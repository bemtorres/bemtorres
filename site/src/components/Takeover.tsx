import { useEffect, useState } from "react";
import { sfx } from "./sound";

interface Props {
  onUnlock: () => void;
}

const PASSWORD = "cafe2026";
const WALLET = "bc1qpegaso7xcafe2026librex9f2k4mz8qv6t5hj3w";
const FLAG = "pegaso-takeover";
const DEADLINE = "pegaso-deadline";
const HOURS = 47;

function fmt(ms: number): string {
  const s = Math.max(Math.floor(ms / 1000), 0);
  const h = Math.floor(s / 3600).toString().padStart(2, "0");
  const m = Math.floor((s % 3600) / 60).toString().padStart(2, "0");
  const ss = (s % 60).toString().padStart(2, "0");
  return `${h}:${m}:${ss}`;
}

/** Página tomada por PEGASO tras perder: fondo negro, countdown, wallet y contraseña. Persiste en caché. */
export default function Takeover({ onUnlock }: Props) {
  const [left, setLeft] = useState(HOURS * 3600 * 1000);
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [freed, setFreed] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let dl = Number(window.localStorage.getItem(DEADLINE) || 0);
    if (!dl || dl < Date.now()) {
      dl = Date.now() + HOURS * 3600 * 1000;
      window.localStorage.setItem(DEADLINE, String(dl));
    }
    const tick = () => setLeft(dl - Date.now());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const unlock = () => {
    if (value.trim().toLowerCase() === PASSWORD) {
      setFreed(true);
      sfx.unlock();
      window.setTimeout(onUnlock, 1800);
    } else {
      setError("✖ contraseña incorrecta — revisa la pista del informante 🕵️");
    }
  };

  const copy = () => {
    navigator.clipboard?.writeText(WALLET).then(
      () => setCopied(true),
      () => setCopied(false),
    );
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-[300] overflow-y-auto bg-black font-mono text-neutral-100">
      <div className="mx-auto w-[min(94vw,680px)] px-4 py-10">
        <p className="mb-2 text-5xl" aria-hidden="true">☠</p>
        <p className="mb-1 text-sm tracking-widest text-emerald-400">ORGANIZACIÓN PEGASO — iniciativa pegaso</p>
        <h1 className="mb-4 text-3xl font-extrabold text-white sm:text-4xl">
          ESTE SITIO HA SIDO TOMADO
        </h1>
        <div className="mb-4 rounded-lg border border-emerald-800 bg-neutral-950 p-4 text-sm leading-relaxed">
          <p className="text-white">▸ servidores comprometidos: 3/3 ✔</p>
          <p className="text-neutral-400">cafeycodigo · sara3a · puntoevento — todos bajo nuestro control</p>
          <p className="mt-2 text-white">▸ control total en:</p>
          <p className={`text-4xl font-extrabold ${left <= 0 ? "text-rose-400" : "text-emerald-300"}`}>
            {left <= 0 ? "00:00:00 💀" : fmt(left)}
          </p>
          {left <= 0 && <p className="text-rose-300">PEGASO ACTIVADO… (mentira, nada pasó 😎)</p>}
        </div>

        <div className="mb-4 rounded-lg border border-neutral-800 bg-neutral-950 p-4 text-sm">
          <p className="mb-2 text-white">Para recuperar tu sitio deposita <span className="font-bold text-emerald-300">0.05 BTC</span> en:</p>
          <div className="mb-2 break-all rounded bg-black p-2 text-xs text-emerald-200">{WALLET}</div>
          <button onClick={copy} className="rounded border border-emerald-700 px-3 py-1 text-xs text-emerald-300 hover:bg-emerald-950">
            {copied ? "✔ copiada" : "⧉ copiar wallet"}
          </button>
          <p className="mt-2 text-neutral-400">Tras el depósito recibirás una contraseña. Ingrésala abajo:</p>
          <div className="mt-2 flex gap-2">
            <input
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                setError("");
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") unlock();
              }}
              type="text"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              aria-label="Contraseña de desbloqueo"
              placeholder="contraseña…"
              className="w-full rounded border border-neutral-700 bg-black px-3 py-2 text-sm text-white outline-none placeholder:text-neutral-600 focus:border-emerald-500"
            />
            <button onClick={unlock} className="shrink-0 rounded bg-emerald-600 px-4 py-2 text-sm font-bold text-black hover:bg-emerald-400">
              DESBLOQUEAR
            </button>
          </div>
          {error && <p className="mt-2 text-xs text-rose-400">{error}</p>}
          <p className="mt-2 text-xs text-neutral-500">pista del informante 🕵️: lo que Benjamín siempre tiene en la mano + el año actual</p>
          {freed && (
            <p className="mt-3 rounded border border-emerald-500 bg-emerald-950 p-2 text-center font-bold text-emerald-300">
              ✔ CONTRASEÑA ACEPTADA — SISTEMA LIBERADO. Bienvenido de vuelta ☕
            </p>
          )}
        </div>

        <p className="text-center text-[11px] text-neutral-600">
          todo simulado con fines lúdicos — no deposites nada real 😇 · esto persiste en caché hasta desbloquear
        </p>
      </div>
    </div>
  );
}

export { FLAG, DEADLINE };
