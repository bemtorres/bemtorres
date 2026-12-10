import { useEffect, useRef, useState } from "react";
import FloatWin from "./FloatWin";

interface Props {
  onClose: () => void;
}

type Status = "pidiendo" | "activa" | "denegada" | "no-disponible";

/** Visor de cámara real con estética de vigilancia hacker (todo en tu navegador, nada sale de aquí). */
export default function CamViewer({ onClose }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [status, setStatus] = useState<Status>("pidiendo");
  const [clock, setClock] = useState("");
  const [box, setBox] = useState({ x: 20, y: 25 });

  useEffect(() => {
    let alive = true;
    if (!navigator.mediaDevices?.getUserMedia) {
      setStatus("no-disponible");
      return;
    }
    navigator.mediaDevices
      .getUserMedia({ video: { width: { ideal: 640 }, height: { ideal: 480 } }, audio: false })
      .then((stream) => {
        if (!alive) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
        }
        setStatus("activa");
      })
      .catch(() => {
        if (alive) setStatus("denegada");
      });
    return () => {
      alive = false;
      streamRef.current?.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    };
  }, []);

  useEffect(() => {
    const tick = () => setClock(new Date().toLocaleTimeString("es-CL", { hour12: false }));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  // cajita de "detección facial" que deambula
  useEffect(() => {
    if (status !== "activa") return;
    const id = window.setInterval(() => {
      setBox({ x: 8 + Math.random() * 55, y: 12 + Math.random() * 45 });
    }, 1600);
    return () => window.clearInterval(id);
  }, [status]);

  return (
    <FloatWin title="📷 CAM-0 — visor de vigilancia" seed={6} width="w-[min(94vw,480px)]" smart estW={480} onClose={onClose}>
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-emerald-900 bg-black font-mono">
        {status === "activa" ? (
          <>
            <video ref={videoRef} muted playsInline className="h-full w-full object-cover" style={{ filter: "sepia(0.4) hue-rotate(70deg) saturate(1.4)" }} />
            {/* scanlines */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{ background: "repeating-linear-gradient(0deg, rgba(0,255,65,0.07) 0 1px, transparent 1px 3px)" }}
            />
            {/* esquinas del visor */}
            <div className="pointer-events-none absolute left-2 top-2 h-6 w-6 border-l-2 border-t-2 border-emerald-400" />
            <div className="pointer-events-none absolute right-2 top-2 h-6 w-6 border-r-2 border-t-2 border-emerald-400" />
            <div className="pointer-events-none absolute bottom-2 left-2 h-6 w-6 border-b-2 border-l-2 border-emerald-400" />
            <div className="pointer-events-none absolute bottom-2 right-2 h-6 w-6 border-b-2 border-r-2 border-emerald-400" />
            {/* REC + hora */}
            <div className="absolute left-3 top-3 flex items-center gap-1.5 text-xs font-bold text-rose-400">
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-rose-500" /> REC
            </div>
            <div className="absolute right-3 top-3 text-xs text-emerald-300">{clock} 📷 CAM-0</div>
            {/* sujeto detectado */}
            <div
              className="absolute border-2 border-emerald-400 transition-all duration-1000"
              style={{ left: `${box.x}%`, top: `${box.y}%`, width: "30%", height: "32%" }}
            >
              <span className="absolute -top-5 left-0 whitespace-nowrap bg-black/70 px-1 text-[10px] text-emerald-300">
                SUJETO: programador ☕ 98.2%
              </span>
            </div>
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] text-emerald-300/80">
              ANALIZANDO ROSTRO… HLACT-042 · parpadeo detectado ✔
            </div>
          </>
        ) : (
          <div className="grid h-full place-items-center p-6 text-center text-xs text-neutral-400">
            {status === "pidiendo" && <p className="animate-pulse">📡 solicitando acceso a la cámara…</p>}
            {status === "denegada" && (
              <p>🛡️ Permiso denegado — tu navegador te protege del hacker (bien por él). Activa la cámara e intenta de nuevo.</p>
            )}
            {status === "no-disponible" && <p>⚠ Este navegador no expone la cámara (se necesita HTTPS o localhost).</p>}
          </div>
        )}
      </div>
      <p className="px-1 pt-1 font-mono text-[10px] text-neutral-500">
        feed 100% local — nada se graba ni se envía · <span className="text-emerald-400">hacker -cam stop</span> para apagar
      </p>
    </FloatWin>
  );
}
