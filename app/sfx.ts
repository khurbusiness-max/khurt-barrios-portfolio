// Tiny synthesized sound-effects engine (Web Audio, no audio files).
// Sounds only play after the visitor's first click/tap/key (browser rule).

type Listener = (on: boolean) => void;

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let noiseBuf: AudioBuffer | null = null;
let enabled = true;
let lastHover = 0;
const listeners = new Set<Listener>();

function readPref() {
  try {
    return localStorage.getItem("kb-sound") !== "off";
  } catch {
    return true;
  }
}

function ensure(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.6;
    const comp = ctx.createDynamicsCompressor();
    master.connect(comp).connect(ctx.destination);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  if (ctx.state === "suspended") ctx.resume().catch(() => {});
  return ctx;
}

function ready() {
  return enabled && ctx && ctx.state === "running" && master ? ctx : null;
}

function tone(freq: number, endFreq: number, dur: number, vol: number, type: OscillatorType = "sine", delay = 0) {
  const c = ready();
  if (!c || !master) return;
  const t = c.currentTime + delay;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  o.frequency.exponentialRampToValueAtTime(endFreq, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.006);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(master);
  o.start(t);
  o.stop(t + dur + 0.02);
}

function noise(dur: number, vol: number, f1: number, f2: number, q = 1.2, delay = 0) {
  const c = ready();
  if (!c || !master || !noiseBuf) return;
  const t = c.currentTime + delay;
  const src = c.createBufferSource();
  src.buffer = noiseBuf;
  const bp = c.createBiquadFilter();
  bp.type = "bandpass";
  bp.Q.value = q;
  bp.frequency.setValueAtTime(f1, t);
  bp.frequency.exponentialRampToValueAtTime(f2, t + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + dur * 0.35);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(bp).connect(g).connect(master);
  src.start(t);
  src.stop(t + dur + 0.05);
}

export const sfx = {
  init() {
    enabled = readPref();
    const unlock = () => ensure();
    window.addEventListener("pointerdown", unlock, { passive: true });
    window.addEventListener("keydown", unlock);
  },
  isOn: () => enabled,
  subscribe(fn: Listener) {
    listeners.add(fn);
    return () => {
      listeners.delete(fn);
    };
  },
  set(on: boolean) {
    enabled = on;
    try {
      localStorage.setItem("kb-sound", on ? "on" : "off");
    } catch {}
    listeners.forEach((l) => l(on));
    if (on) {
      ensure();
      window.setTimeout(() => sfx.chime(), 60);
    }
  },
  hover() {
    const now = performance.now();
    if (now - lastHover < 70) return;
    lastHover = now;
    tone(2600, 1900, 0.05, 0.035);
  },
  click() {
    tone(720, 260, 0.11, 0.12, "triangle");
    noise(0.05, 0.05, 3000, 1500, 0.8);
  },
  tab() {
    tone(1300, 900, 0.07, 0.07, "sine");
    tone(1950, 1600, 0.06, 0.03, "sine", 0.03);
  },
  whoosh() {
    noise(0.55, 0.22, 300, 2800, 1.4);
    tone(160, 70, 0.5, 0.05, "sine");
  },
  chime() {
    [1568, 2093, 2637].forEach((f, i) => tone(f, f * 0.995, 0.5, 0.06, "sine", i * 0.06));
  },
  sparkle() {
    const notes = [1760, 2093, 2349, 2637, 3136, 3520];
    for (let i = 0; i < 6; i++) {
      const f = notes[Math.floor(Math.random() * notes.length)];
      tone(f, f * 0.99, 0.45 + Math.random() * 0.3, 0.045, "sine", i * 0.045);
    }
    noise(0.25, 0.05, 6000, 9000, 2);
  },
};
