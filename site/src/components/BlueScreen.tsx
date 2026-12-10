import { useEffect, useState } from "react";

interface Props {
  onDone: () => void;
}

/** Pantallazo azul de la derrota: mensaje, reinicio simulado y apagado total. */
export default function BlueScreen({ onDone }: Props) {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setPct((p) => {
        const n = p + 1 + Math.floor(Math.random() * 3);
        return n >= 100 ? 100 : n;
      });
    }, 90);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (pct < 100) return;
    const id = window.setTimeout(onDone, 1000);
    return () => window.clearTimeout(id);
  }, [pct, onDone]);

  const stage =
    pct < 30
      ? "recopilando información del fracaso…"
      : pct < 60
        ? "cerrando túneles VPN…"
        : pct < 85
          ? "apagando lluvia matrix…"
          : "reiniciando servidor…";

  return (
    <div className="fixed inset-0 z-[200] flex items-center overflow-y-auto bg-[#0078d7] text-white">
      <div className="mx-auto w-[min(92vw,640px)] px-6 py-10">
        <p className="mb-6 text-[110px] leading-none" aria-hidden="true">:(</p>
        <p className="mb-4 text-2xl font-semibold sm:text-3xl">
          HAS PERDIDO — la amenaza tomó el servidor
        </p>
        <p className="mb-4">Tu servidor ha tenido un problema y necesita reiniciarse. {stage}</p>
        <p className="mb-6">{pct}% completado</p>
        <p className="text-sm">Código de derrota: KILL_DEMASIADO_LENTO</p>
        <p className="mt-8 text-xs opacity-80">
          pista: la próxima vez mata los rojos más rápido · o toma café antes ☕
        </p>
      </div>
    </div>
  );
}
