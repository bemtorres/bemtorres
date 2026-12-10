/* Motor de sonido 8-bit sin assets: WebAudio + ondas cuadradas. Todo simulado, como el resto. */

let ctx: AudioContext | null = null;
let enabled: boolean =
  typeof localStorage === "undefined" ? true : localStorage.getItem("cafe-sound") !== "off";

function ac(): AudioContext | null {
  if (!enabled || typeof window === "undefined") return null;
  try {
    if (!ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      ctx = new AC();
    }
    if (ctx.state === "suspended") void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function tone(
  freq: number,
  dur = 0.08,
  type: OscillatorType = "square",
  vol = 0.035,
  when = 0,
  slideTo?: number,
): void {
  const c = ac();
  if (!c) return;
  try {
    const t = c.currentTime + when;
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(Math.max(freq, 1), t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(slideTo, 1), t + dur);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(c.destination);
    o.start(t);
    o.stop(t + dur + 0.03);
  } catch {
    // silencio: el show debe continuar
  }
}

const seq = (notes: number[], step = 0.1, dur = 0.12, type: OscillatorType = "square", vol = 0.04): void => {
  notes.forEach((f, i) => tone(f, dur, type, vol, i * step));
};

export const sfx = {
  /** tecla presionada */
  key(): void {
    tone(620 + Math.random() * 380, 0.03, "square", 0.018);
  },
  /** click de botones */
  click(): void {
    tone(440, 0.06, "square", 0.03);
  },
  /** comando OK */
  ok(): void {
    tone(523, 0.07);
    tone(784, 0.09, "square", 0.035, 0.07);
  },
  /** error */
  error(): void {
    tone(220, 0.14, "sawtooth", 0.04, 0, 110);
  },
  /** arranque de la terminal */
  boot(): void {
    seq([262, 330, 392, 523], 0.09, 0.09);
  },
  /** login correcto */
  login(): void {
    tone(660, 0.07);
    tone(990, 0.1, "square", 0.035, 0.08);
  },
  /** instalación completa */
  install(): void {
    tone(880, 0.05);
    tone(1174, 0.09, "square", 0.035, 0.06);
  },
  /** entrada al modo hacker */
  matrix(): void {
    tone(100, 0.4, "sawtooth", 0.05, 0, 800);
    tone(800, 0.3, "square", 0.03, 0.35, 1600);
  },
  /** victoria en batalla */
  victory(): void {
    seq([523, 659, 784, 1046, 1318], 0.1, 0.12);
  },
  /** derrota en batalla */
  defeat(): void {
    seq([400, 340, 280, 180], 0.15, 0.16, "sawtooth", 0.045);
  },
  /** pantallazo azul */
  bsod(): void {
    tone(90, 0.7, "sawtooth", 0.06, 0, 55);
    tone(55, 0.9, "square", 0.04, 0.5, 40);
  },
  /** sistema liberado */
  unlock(): void {
    seq([784, 988, 1175, 1568], 0.08, 0.1, "triangle", 0.05);
  },
};

export function setSound(on: boolean): void {
  enabled = on;
  try {
    localStorage.setItem("cafe-sound", on ? "on" : "off");
  } catch {
    // sin caché: suena igual esta vez
  }
}

export function soundOn(): boolean {
  return enabled;
}
