import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "@heroui/react";

interface Props {
  title: ReactNode;
  seed?: number;
  width?: string;
  z?: number;
  barClass?: string;
  borderClass?: string;
  titleClass?: string;
  /** Si true, aparece al lado contrario de la terminal ([data-term-win]) para no taparla. */
  smart?: boolean;
  /** Ancho estimado (px) usado por el posicionamiento smart. */
  estW?: number;
  onClose?: () => void;
  children: ReactNode;
}

/** Ventana flotante arrastrable e independiente. */
export default function FloatWin({
  title,
  seed = 0,
  width = "w-[min(92vw,420px)]",
  z = 95,
  barClass = "border-emerald-900 bg-black",
  borderClass = "border-emerald-500",
  titleClass = "text-emerald-300",
  smart = false,
  estW = 420,
  onClose,
  children,
}: Props) {
  const [pos, setPos] = useState<{ x: number; y: number }>(() => {
    if (typeof window === "undefined") return { x: 40 + (seed % 3) * 60, y: 80 + seed * 46 };
    if (smart) {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const w = Math.min(estW, vw - 32);
      let toRight = true;
      const term = document.querySelector("[data-term-win]");
      if (term) {
        const r = term.getBoundingClientRect();
        toRight = r.left + r.width / 2 < vw / 2;
      }
      return {
        x: toRight ? Math.max(vw - w - 16, 8) : 16,
        y: Math.min(64 + (seed % 5) * 44, Math.max(vh - 340, 8)),
      };
    }
    const w = Math.min(window.innerWidth - 440, 30 + (seed % 3) * 340);
    return { x: Math.max(w, 8), y: Math.max(64 + Math.floor(seed / 3) * 240 - (seed % 3) * 30, 8) };
  });
  const [dragging, setDragging] = useState(false);
  const winRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ sx: number; sy: number; ox: number; oy: number } | null>(null);

  const startDrag = (e: React.PointerEvent) => {
    dragRef.current = { sx: e.clientX, sy: e.clientY, ox: pos.x, oy: pos.y };
    setDragging(true);
  };

  useEffect(() => {
    if (!dragging) return;
    const move = (e: PointerEvent) => {
      const d = dragRef.current;
      if (!d || !winRef.current) return;
      const w = winRef.current.offsetWidth;
      const x = Math.min(Math.max(d.ox + e.clientX - d.sx, 4), Math.max(window.innerWidth - w - 4, 4));
      const y = Math.min(Math.max(d.oy + e.clientY - d.sy, 4), Math.max(window.innerHeight - 80, 4));
      setPos({ x, y });
    };
    const up = () => {
      setDragging(false);
      dragRef.current = null;
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, [dragging]);

  return (
    <div ref={winRef} className={`fixed ${width}`} style={{ left: pos.x, top: pos.y, zIndex: z }}>
      <div className={`overflow-hidden rounded-xl border-2 ${borderClass} bg-neutral-950/95 shadow-2xl backdrop-blur`}>
        <div
          className={`flex cursor-move select-none items-center gap-2 border-b px-3 py-1.5 ${barClass}`}
          onPointerDown={startDrag}
        >
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" aria-hidden="true" />
          <span className={`ml-1 truncate font-mono text-[11px] font-bold ${titleClass}`}>{title}</span>
          {onClose && (
            <span className="ml-auto" onPointerDown={(e) => e.stopPropagation()}>
              <Button isIconOnly size="sm" variant="light" aria-label="Cerrar ventana" onPress={onClose} className="h-6 min-w-6 text-neutral-400">
                ✕
              </Button>
            </span>
          )}
        </div>
        <div className="p-2">{children}</div>
      </div>
    </div>
  );
}
