import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GAP, LANDED, World, pose } from './world';
import { toggleSound, play as sfx } from './sound';
import { THEMES, TOKENS, type Theme } from './themes';

gsap.registerPlugin(ScrollTrigger);
const root = document.documentElement;
const $ = <T extends HTMLElement>(s: string) => document.querySelector<T>(s)!;
let world: World | undefined;

// ---- Themes: the same tokens go to CSS and to the 3D world ----
function setTheme(t: Theme, instant = false) {
  for (const k of TOKENS) root.style.setProperty(`--${k}`, t[k]);
  // Text on the accent colour: dark on light accents, white on dark ones.
  const [r, g, b] = [1, 3, 5].map((i) => (parseInt(t.a.slice(i, i + 2), 16) / 255) ** 2.2);
  root.style.setProperty('--onA', 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.22 ? '#1a0f38' : '#ffffff');
  root.style.colorScheme = t.night ? 'dark' : 'light';
  document.querySelector('meta[name=theme-color]')!.setAttribute('content', t.bg);
  try { localStorage.setItem('theme', t.name); } catch { /* private mode: the choice just is not remembered */ }
  world?.setTheme(t, instant);
}
let saved = ''; try { saved = localStorage.getItem('theme') ?? ''; } catch { /* see above */ }
const first = THEMES.find((t) => t.name === saved) ?? THEMES[0];
$('.themes').append(...THEMES.map((t) => {
  const label = document.createElement('label'), input = document.createElement('input');
  Object.assign(input, { type: 'radio', name: 'theme', checked: t === first, id: `theme-${t.name}` });
  input.setAttribute('aria-label', `${t.name} theme`); label.title = t.name;
  label.style.background = `linear-gradient(135deg, ${t.bg} 50%, ${t.a} 50%)`;
  input.addEventListener('change', () => { setTheme(t); world?.hopCar(); });
  label.append(input); return label;
}));
setTheme(first, true);

// ---- Code colouring, for JSON, Ruby and Python ----
const TOKEN = /(# .*)|("(?:[^"\\]|\\.)*")|(@[\w.]+)|(:[a-z_]+\b|\b\d+(?:\.\d+)?\b)|\b(case|when|then|end|do|unless|next|if|head|POST|def|return)\b|(\.\w+[!?]?)/g;
for (const code of document.querySelectorAll('pre code')) {
  const src = code.textContent!; code.textContent = ''; let at = 0;
  for (const m of src.matchAll(TOKEN)) {
    const span = document.createElement('span');
    span.className = m[1] ? 't-c' : m[2] ? (m[2] === '"Accepted"' ? 't-ok' : m[2] === '"Invalid"' ? 't-no' : 't-s') : m[3] ? 't-f' : m[4] ? 't-n' : m[5] ? 't-k' : 't-f';
    span.textContent = m[0]; code.append(src.slice(at, m.index), span); at = m.index! + m[0].length;
  }
  code.append(src.slice(at));
}
$('#copy').addEventListener('click', async (e) => {
  const b = e.currentTarget as HTMLButtonElement;
  try { await navigator.clipboard.writeText('raghavkrsingh01@gmail.com'); b.textContent = 'Copied'; } catch { b.textContent = 'Select and copy it'; }
  setTimeout(() => { b.textContent = 'Copy'; }, 2000);
});

// ---- The drive ----
const STEP = 1.8; // each stop is 180vh of scrolling; one timeline unit is one screen
function buildDrive() {
  const tl = gsap.timeline({ defaults: { duration: 1.3, ease: 'sine.inOut' } });
  const go = (i: number, v: Partial<typeof pose>) => tl.to(pose, { car: i * GAP, lead: 0, height: 1.7, depth: -2.4, azimuth: -0.22, elevation: 0.24, distance: 17, aside: 1, ...v }, (i - 1) * STEP);
  const then = (i: number, v: Partial<typeof pose>, at: number, duration: number, ease = 'power2.out') => tl.to(pose, { ...v, duration, ease }, (i - 1) * STEP + at);
  go(1, { azimuth: 0.3, elevation: 0.2, distance: 17.5, height: 2 }); then(1, { plug: 1 }, 0.95, 0.4);
  then(2, { plug: 0 }, 0, 0.1);
  go(2, { car: 2 * GAP - 0.4, lead: 0.6, azimuth: -0.42, elevation: 0.3, distance: 15.5, height: 1.4, depth: -1.4 }); then(2, { gate: 1 }, 0.85, 0.4, 'back.out(1.6)');
  go(3, { azimuth: 0.26, elevation: 0.14, height: 2.4, depth: -3, distance: 18 });
  go(4, { car: 4 * GAP - 3.1, lead: 3.1, azimuth: -0.26, elevation: 0.16, height: 2, depth: -2.6 }); then(4, { kwh: 6.42 }, 0.6, 1.1, 'none');
  go(5, { azimuth: 0.34, elevation: 0.27, distance: 18.5, height: 1.9, depth: -3 });
  go(6, { azimuth: -0.12, elevation: 0.13, distance: 20.5, lead: -0.3, height: 2.7 }); then(6, { bricks: 1 }, 0.45, 1.0, 'none');
  go(7, { azimuth: 0.2, elevation: 0.17, distance: 20, height: 2.5, depth: -2.6 }); then(7, { party: 1 }, 0.8, 0.3);
  return tl.to({}, { duration: 0.01 }, 7 * STEP - 0.01);
}

const steps = [...document.querySelectorAll<HTMLElement>('.step')];
const built = [...document.querySelectorAll<HTMLElement>('.built li')];

/** Page positions are measured once per layout, not on every scroll, which keeps scrolling light. */
let cards: { el: HTMLElement; gone: number; shown: number }[] = [], stops: number[] = [], tourEnd = 1;
function measure() {
  const vh = innerHeight, tour = $('.tour');
  cards = [...document.querySelectorAll<HTMLElement>('main .card, .hero .copy')].map((el) => {
    const step = el.closest<HTMLElement>('.step');
    // A card starts to leave when the bottom of its section pushes it off its resting place.
    return { el, shown: -1, gone: step ? step.offsetTop + step.offsetHeight - el.offsetHeight - parseFloat(getComputedStyle(el).top) : 0 };
  });
  tourEnd = tour.offsetTop + tour.offsetHeight - vh;
  stops = [0, ...steps.map((s) => Math.min(s.offsetTop + vh * 0.62, tourEnd)), $('.rest').offsetTop];
  onScroll();
}
/** Cards fade as they leave their resting place; the battery fills as you drive. */
function onScroll() {
  const y = scrollY;
  for (const c of cards) { const o = Math.round(gsap.utils.clamp(0, 1, 1.15 - (y - c.gone) / (innerHeight * 0.2)) * 100) / 100; if (o !== c.shown) { c.shown = o; c.el.style.opacity = String(o); } }
  const f = gsap.utils.clamp(0.08, 1, 0.08 + (y / tourEnd) * 0.92);
  $('.battery i').style.transform = `scaleX(${f})`; $('.battery b').textContent = `${Math.round(f * 100)}%`;
  const at = here(); $<HTMLButtonElement>('.prev').disabled = at === 0; $<HTMLButtonElement>('.next').disabled = at === 0 || y >= stops[stops.length - 1] - 4; // the hero has its own start button
  $('.next span').textContent = at >= steps.length ? 'Experience' : 'Next stop';
  idle();
}

// ---- Stop to stop, with the buttons or the arrow keys ----
/** The stop we are at, or have just passed. */
const here = () => { let i = 0; while (i < stops.length - 1 && scrollY >= stops[i + 1] - innerHeight * 0.5) i++; return i; };
let glide: gsap.core.Tween | undefined, heading = 0, timer = 0;
function idle() { const n = $('.steps'); n.classList.remove('nudge'); clearTimeout(timer); timer = window.setTimeout(() => n.classList.add('nudge'), 5000); }
function goTo(i: number) {
  heading = gsap.utils.clamp(0, stops.length - 1, i); const y = stops[heading];
  glide?.kill(); if (matchMedia('(prefers-reduced-motion: reduce)').matches) { scrollTo(0, y); return; }
  const p = { y: scrollY }; glide = gsap.to(p, { y, duration: 1.7, ease: 'sine.inOut', onUpdate: () => scrollTo(0, p.y), onComplete: () => { glide = undefined; } });
}
/** Pressing again while moving goes on to the stop after that. */
const move = (by: number) => goTo((glide ? heading : here()) + by);
function setUpSteps() {
  $('.steps').hidden = false;
  $('.next').addEventListener('click', () => move(1)); $('.prev').addEventListener('click', () => move(-1));
  for (const n of ['wheel', 'touchstart']) addEventListener(n, () => { glide?.kill(); glide = undefined; }, { passive: true });
  addEventListener('keydown', (e) => {
    if (world!.playing || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || (e.target as Element).closest?.('.themes, input, textarea, pre')) return;
    const by = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0; if (!by) return;
    const last = stops[stops.length - 1]; if (scrollY > last + 4 || (by > 0 && scrollY >= last - 4)) return; // past the drive, arrows scroll as usual
    e.preventDefault(); if (!e.repeat) move(by);
  });
  document.querySelector('.hero .btn')!.addEventListener('click', (e) => { e.preventDefault(); goTo(1); });
}

// ---- The playground ----
let hush = 0;
function say(text: string) { const t = $('.toast'); t.textContent = text; t.classList.add('show'); clearTimeout(hush); hush = window.setTimeout(() => t.classList.remove('show'), 2600); }

function setUpPlay(w: World) {
  const hud = $('.hud'), main = $('main'), header = $('header'), down = new Set<string>(), stick = $('.stick'), knob = $('.stick i'); let opener: HTMLElement | null = null;
  const KEYS: Record<string, [number, number]> = { ArrowUp: [0, 1], KeyW: [0, 1], ArrowDown: [0, -1], KeyS: [0, -1], ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0] };
  const steer = () => { let x = 0, y = 0; for (const k of down) { x += KEYS[k][0]; y += KEYS[k][1]; } const l = Math.hypot(x, y) || 1; w.park.input.x = x / l; w.park.input.y = y / l; };
  const release = () => { down.clear(); w.park.input.x = w.park.input.y = 0; knob.style.transform = ''; };
  const set = (on: boolean) => {
    if (on === w.playing) return;
    release(); root.classList.toggle('playing', on); main.inert = header.inert = on; hud.hidden = !on; w.setPlaying(on); root.classList.remove('can-poke');
    if (on) { hud.focus({ preventScroll: true }); say(matchMedia('(pointer: coarse)').matches ? 'Drag the stick to drive' : 'Arrow keys to drive, Space to jump'); } else { opener?.focus({ preventScroll: true }); $('.toast').classList.remove('show'); }
  };
  document.querySelectorAll<HTMLElement>('[data-play]').forEach((b) => { b.hidden = false; b.addEventListener('click', () => { opener = b; set(true); }); });
  $('.exit').addEventListener('click', () => set(false));
  $('.jump').addEventListener('click', () => w.park.jump());
  addEventListener('keydown', (e) => {
    if (!w.playing || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.code === 'Escape') set(false);
    else if (KEYS[e.code]) { e.preventDefault(); down.add(e.code); steer(); }
    else if (e.code === 'Space' && !(e.target as Element).closest('button')) { e.preventDefault(); if (!e.repeat) w.park.jump(); }
    else if (e.code === 'KeyH' && !e.repeat) sfx('honk');
  });
  addEventListener('keyup', (e) => { if (down.delete(e.code)) steer(); });
  addEventListener('blur', release);
  const drag = (e: PointerEvent) => { const r = stick.getBoundingClientRect(), R = r.width / 2; let x = (e.clientX - r.left - R) / R, y = (e.clientY - r.top - R) / R; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } knob.style.transform = `translate(${x * 38}px, ${y * 38}px)`; w.park.input.x = x; w.park.input.y = -y; };
  stick.addEventListener('pointerdown', (e) => { stick.setPointerCapture(e.pointerId); drag(e); });
  stick.addEventListener('pointermove', (e) => { if (stick.hasPointerCapture(e.pointerId)) drag(e); });
  for (const n of ['pointerup', 'pointercancel']) stick.addEventListener(n, release);
}
document.querySelectorAll<HTMLElement>('.sound').forEach((b) => b.addEventListener('click', () => { const on = toggleSound(); document.querySelectorAll('.sound').forEach((x) => { x.setAttribute('aria-pressed', String(on)); }); }));

async function init() {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  await Promise.all(["800 20px 'Unbounded'", "700 20px 'JetBrains Mono'"].map((f) => document.fonts.load(f)));
  world = new World($<HTMLCanvasElement>('#scene'), matchMedia('(max-width: 860px), (pointer: coarse)').matches, calm, THEMES.find((t) => $<HTMLInputElement>(`#theme-${t.name}`).checked)!, { say, cells: (got, all) => { $('.cells b').textContent = `${got}/${all}`; } });
  root.classList.add('is-live');
  world.start(() => { root.dataset.scene = 'live'; });

  const tl = buildDrive();
  if (calm) {
    tl.pause(0); const show = (t: number) => { tl.time(t); world!.wake(); };
    steps.forEach((el, i) => ScrollTrigger.create({ trigger: el, start: 'top center', onEnter: () => show(i * STEP + 1.75), onLeaveBack: () => show(i ? (i - 1) * STEP + 1.75 : 0) }));
  } else {
    ScrollTrigger.create({ animation: tl, trigger: '.tour', start: 'top bottom', end: 'bottom bottom', scrub: 1 });
    if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
      let checked = 0;
      addEventListener('pointermove', (e) => {
        if (!world!.playing) world!.setPointer((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
        if (e.timeStamp - checked < 90) return; checked = e.timeStamp;
        root.classList.toggle('can-poke', !(e.target as Element).closest?.('a, button, label, .card, .rest, header, .hud') && world!.over(e.clientX, e.clientY));
      }, { passive: true });
    }
  }
  setUpPlay(world);
  addEventListener('click', (e) => { if (!(e.target as Element).closest('a, button, label, .card, .rest, header, .hud')) world!.poke(e.clientX, e.clientY); });
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: onScroll, onRefresh: measure });
  setUpSteps();
  built.forEach((li, r) => { li.addEventListener('click', () => world!.hopRow(r)); li.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') world!.hopRow(r); }); });
  // One clock for scrolling, camera and world: GSAP moves things first, then the world draws.
  let lit = -1;
  gsap.ticker.add((_time, ms) => {
    world!.tick(ms);
    const n = LANDED.filter((v) => pose.bricks >= v).length; if (n !== lit) { lit = n; built.forEach((li, r) => li.classList.toggle('on', r < n)); }
  });
  ScrollTrigger.create({ trigger: '.rest', start: 'top top', end: 'max', onEnter: () => world!.setCovered(true), onLeaveBack: () => world!.setCovered(false) });
  Object.assign(window, { __world: world, __pose: pose });
}

init().catch((err) => {
  console.warn('3D scene unavailable, showing the still image instead.', err);
  root.classList.remove('is-live'); root.dataset.scene = 'still';
});
