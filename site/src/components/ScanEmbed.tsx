import { useEffect, useRef, useState } from "react";
import FloatWin from "./FloatWin";

interface Props {
  target: string;
  onClose: () => void;
}

const CJK = "取得中下载页面扫描漏洞表单数据包头服务器证书黑客アイウエオ01";

function randCjk(n: number): string {
  let s = "";
  for (let k = 0; k < n; k += 1) s += CJK[Math.floor(Math.random() * CJK.length)];
  return s;
}

const SCRIPT: string[] = [
  "» resolviendo DNS… ✔ 104.21.33.7",
  "» handshake TLS 1.3 … cifrado negociado 🔒",
  "» leyendo headers: server, x-powered-by-café …",
  "» mapa del sitio: 14 rutas encontradas",
  "» formularios detectados: 3 (login, contacto, newsletter)",
  "» cookies: 12 (2 sospechosamente dulces 🍪)",
  "» escaneando puertos 80/443/8080 … abiertos",
  "» ⚠ vulnerabilidad decorativa: falta un café en el footer",
  "» ⚠ el botón 'enviar' tiembla al pasar el mouse (nivel: crítico)",
  "» volcando HTML… " + "黒".repeat(3),
  "» ✔ ESCANEO COMPLETO — 0 daños reales",
];

export default function ScanEmbed({ target, onClose }: Props) {
  const [log, setLog] = useState<string[]>([]);
  const [pct, setPct] = useState(0);
  const [showFrame, setShowFrame] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);

  // log de escaneo progresivo
  useEffect(() => {
    let i = 0;
    const id = window.setInterval(() => {
      if (i < SCRIPT.length) {
        const line = SCRIPT[i].includes("黒") ? `${SCRIPT[i]} ${randCjk(10)}` : SCRIPT[i];
        setLog((l) => [...l, line]);
        i += 1;
      } else {
        window.clearInterval(id);
      }
    }, 750);
    return () => window.clearInterval(id);
  }, []);

  // descarga simulada
  useEffect(() => {
    const id = window.setInterval(() => {
      setPct((p) => {
        const next = p + 1 + Math.floor(Math.random() * 4);
        if (next >= 100) {
          window.clearInterval(id);
          return 100;
        }
        return next;
      });
    }, 160);
    return () => window.clearInterval(id);
  }, []);

  // aparece el iframe tras el handshake
  useEffect(() => {
    const id = window.setTimeout(() => setShowFrame(true), 1400);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [log]);

  const done = pct >= 100;
  const mb = (pct * 1.37).toFixed(2);

  return (
    <FloatWin
      title={`🌐 SCAN — ${target}`}
      seed={7}
      width="w-[min(94vw,920px)]"
      z={96}
      smart
      estW={920}
      borderClass="border-cyan-400"
      barClass="border-cyan-900 bg-black"
      titleClass="text-cyan-300"
      onClose={onClose}
    >
      <style>{`@keyframes scanY { 0% { top: 0; } 50% { top: calc(100% - 3px); } 100% { top: 0; } }`}</style>
      <div className={`mb-2 font-mono text-[10px] ${done ? "text-emerald-300" : "text-amber-300 animate-pulse"}`}>
        {done ? "✔ CLONADO (mentira)" : "● ESCANEANDO…"}
      </div>
      <div className="grid gap-2 md:grid-cols-[1.2fr_0.8fr]">
        {/* vista previa embebida */}
        <div className="relative h-64 overflow-hidden rounded-lg border border-cyan-900 bg-white md:h-80">
          {showFrame ? (
            <iframe
              src={target}
              title={`Vista previa de ${target}`}
              sandbox="allow-scripts allow-same-origin"
              className="h-full w-full"
            />
          ) : (
            <div className="grid h-full place-items-center bg-neutral-900 font-mono text-xs text-cyan-300">
              estableciendo canal visual… 📡
            </div>
          )}
          {!done && showFrame && (
            <div
              className="pointer-events-none absolute left-0 h-[3px] w-full bg-cyan-300 shadow-[0_0_12px_#22d3ee]"
              style={{ animation: "scanY 2.4s ease-in-out infinite" }}
            />
          )}
          {!done && showFrame && (
            <div className="pointer-events-none absolute right-2 top-2 rounded bg-black/70 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
              ESCANEANDO {pct}%
            </div>
          )}
        </div>

        {/* log + descarga */}
        <div className="flex h-64 flex-col gap-2 md:h-80">
          <div ref={logRef} className="flex-1 overflow-hidden rounded-lg border border-cyan-900 bg-black/60 p-2 font-mono text-[11px] leading-relaxed">
            {log.map((l, i) => (
              <div key={i} className={l.startsWith("» ✔") ? "text-emerald-300" : l.startsWith("» ⚠") ? "text-amber-300" : "text-neutral-300"}>
                {l}
              </div>
            ))}
          </div>
          <div className="rounded-lg border border-cyan-900 bg-black/60 p-2 font-mono text-[11px]">
            <div className="mb-1 flex justify-between text-neutral-300">
              <span>⬇ descargando sitio… {randCjk(6)}</span>
              <span className="text-cyan-300">{pct}% · {mb} MB</span>
            </div>
            <div className="h-2 overflow-hidden rounded bg-neutral-800">
              <div
                className={`h-full rounded transition-all ${done ? "bg-emerald-400" : "bg-cyan-400"}`}
                style={{ width: `${pct}%` }}
              />
            </div>
            {done && <p className="mt-1 text-emerald-300">✔ clonación completa (es broma, todo sigue en su servidor ☕)</p>}
          </div>
        </div>
      </div>
      <p className="pt-1 font-mono text-[10px] text-neutral-500">
        si el sitio bloquea el embed verás un marco vacío — el escaneo igual finge que ve todo 😎 · <span className="text-cyan-400">hacker stop</span> para salir
      </p>
    </FloatWin>
  );
}
