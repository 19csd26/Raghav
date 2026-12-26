/** Small synthesised sounds: no audio files. Off until the visitor turns them on. */
let ctx: AudioContext | undefined;
export const sound = { on: false };
type Name = 'pop' | 'boing' | 'honk' | 'chime' | 'crash' | 'whistle' | 'quack' | 'launch';

export function toggleSound() { sound.on = !sound.on; if (sound.on) { ctx ??= new AudioContext(); void ctx.resume(); play('chime'); } return sound.on; }

function tone(type: OscillatorType, from: number, to: number, len: number, vol = 0.12, delay = 0) {
  const c = ctx!, o = c.createOscillator(), g = c.createGain(), t = c.currentTime + delay;
  o.type = type; o.frequency.setValueAtTime(from, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + len);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  o.connect(g).connect(c.destination); o.start(t); o.stop(t + len + 0.02);
}
function noise(len: number, vol: number, freq: number) {
  const c = ctx!, b = c.createBuffer(1, c.sampleRate * len, c.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 2;
  const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = b; f.type = 'lowpass'; f.frequency.value = freq; g.gain.value = vol; s.connect(f).connect(g).connect(c.destination); s.start();
}
export function play(n: Name) {
  if (!sound.on || !ctx) return;
  if (n === 'pop') tone('sine', 420 + Math.random() * 260, 900, 0.12);
  else if (n === 'boing') tone('triangle', 160, 620, 0.32, 0.16);
  else if (n === 'honk') { tone('square', 392, 388, 0.22, 0.05); tone('square', 494, 490, 0.22, 0.05); }
  else if (n === 'chime') [660, 880, 1175].forEach((f, i) => tone('sine', f, f, 0.35, 0.09, i * 0.08));
  else if (n === 'crash') { noise(0.28, 0.25, 1400); tone('triangle', 210, 70, 0.2, 0.12); }
  else if (n === 'whistle') { tone('sine', 880, 860, 0.5, 0.07); tone('sine', 1108, 1080, 0.5, 0.06); }
  else if (n === 'quack') { tone('sawtooth', 520, 250, 0.14, 0.08); tone('sawtooth', 500, 230, 0.16, 0.08, 0.2); }
  else { noise(1.8, 0.35, 500); tone('sawtooth', 60, 260, 1.7, 0.06); }
}
