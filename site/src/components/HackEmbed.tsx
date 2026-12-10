import { useEffect, useRef, useState } from "react";
import { Button } from "@heroui/react";
import FloatWin from "./FloatWin";

interface Props {
  target: string;
  onClose: () => void;
}

const randIp = () =>
  `${10 + Math.floor(Math.random() * 200)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 254) + 1}`;

const randHex = (n: number) =>
  Array.from({ length: n }, () => "0123456789abcdef"[Math.floor(Math.random() * 16)]).join("");

const NODES = ["zúrich", "reikiavik", "singapur", "são paulo", "toronto", "seúl"];
const USERS = ["root", "admin", "mchio", "sysop", "guest_07", "operator", "daemon", "neo_cat", "sara_ai", "punto_x"];
const PAYLOADS = [
  "payload aceptado ✓ 0x",
  "inyectando segmento… ",
  "bypass firewall ✓ …",
  "acceso parcial… reintentando 黑客",
  "canal cifrado abierto ✓ …",
  "volcando memoria … ",
];

function hashStr(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i += 1) h = (h * 31 + s.charCodeAt(i)) % 997;
  return h;
}

// ---------- Panel VPN ----------
function VpnPanel() {
  const [tick, setTick] = useState(0);
  const [routes, setRoutes] = useState(() =>
    NODES.slice(0, 4).map((n) => ({ node: n, ip: randIp(), ms: 20 + Math.floor(Math.random() * 180) })),
  );
  const connected = tick >= 4;

  useEffect(() => {
    const id = window.setInterval(() => {
      setTick((t) => t + 1);
      setRoutes((rs) => rs.map((r) => ({ ...r, ip: randIp(), ms: 12 + Math.floor(Math.random() * 220) })));
    }, 1200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="flex h-full flex-col rounded-lg border border-emerald-900 bg-black/60 p-3 font-mono text-xs">
      <p className="mb-2 font-bold text-emerald-300">🛡️ VPN — túnel cifrado</p>
      {!connected ? (
        <p className="mb-2 animate-pulse text-amber-300">Conectando a vpn-nodo-0{tick + 1}…</p>
      ) : (
        <p className="mb-2 text-emerald-300">✔ VPN conectada — salida: {routes[0].ip} ({routes[0].node})</p>
      )}
      <div className="grid flex-1 content-start gap-1 overflow-hidden">
        {routes.map((r) => (
          <div key={r.node} className="flex justify-between gap-2 text-neutral-300">
            <span className="truncate">◉ {r.node} · {r.ip}</span>
            <span className={r.ms < 120 ? "text-emerald-300" : "text-amber-300"}>{r.ms}ms</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------- Panel Mapa / radar ----------
function MapPanel({ target }: { target: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const h = hashStr(target);
  const lat = ((h % 160) - 80).toFixed(2);
  const lon = ((h % 340) - 170).toFixed(2);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const W = (canvas.width = 300);
    const H = (canvas.height = 170);
    const cx = W / 2;
    const cy = H / 2;
    const tx = cx + ((h % 120) - 60);
    const ty = cy + ((h % 70) - 35);
    let angle = 0;
    let raf = 0;
    const blips = Array.from({ length: 14 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      life: Math.random(),
    }));
    const draw = () => {
      ctx.fillStyle = "rgba(0, 10, 4, 0.25)";
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = "rgba(0, 255, 65, 0.35)";
      ctx.lineWidth = 1;
      [30, 55, 80].forEach((r) => {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.beginPath();
      ctx.moveTo(cx - 85, cy);
      ctx.lineTo(cx + 85, cy);
      ctx.moveTo(cx, cy - 80);
      ctx.lineTo(cx, cy + 80);
      ctx.stroke();
      // barrido
      const gx = cx + Math.cos(angle) * 85;
      const gy = cy + Math.sin(angle) * 85;
      const grad = ctx.createLinearGradient(cx, cy, gx, gy);
      grad.addColorStop(0, "rgba(0,255,65,0)");
      grad.addColorStop(1, "rgba(0,255,65,0.8)");
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(gx, gy);
      ctx.stroke();
      angle += 0.03;
      // blips aleatorios
      blips.forEach((b) => {
        b.life -= 0.008;
        if (b.life <= 0) {
          b.x = Math.random() * W;
          b.y = Math.random() * H;
          b.life = 1;
        }
        ctx.fillStyle = `rgba(0, 255, 65, ${b.life * 0.7})`;
        ctx.fillRect(b.x, b.y, 2, 2);
      });
      // objetivo
      const pulse = 4 + Math.sin(Date.now() / 250) * 2;
      ctx.strokeStyle = "#ff3b3b";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(tx, ty, pulse + 4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "#ff3b3b";
      ctx.fillRect(tx - 1.5, ty - 1.5, 3, 3);
      ctx.font = "9px monospace";
      ctx.fillText(target, Math.min(tx + 8, W - 90), ty - 6);
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [target, h]);

  return (
    <div className="flex h-full flex-col rounded-lg border border-emerald-900 bg-black/60 p-3 font-mono text-xs">
      <p className="mb-1 font-bold text-emerald-300">🗺️ MAPA — objetivo fijado</p>
      <canvas ref={ref} className="w-full flex-1 rounded" style={{ minHeight: 0 }} />
      <p className="mt-1 text-neutral-400">
        lat {lat} · lon {lon} · <span className="text-rose-400">◉ {target}</span>
      </p>
    </div>
  );
}

// ---------- Panel Base de datos ----------
function DbPanel({ target }: { target: string }) {
  const [rows, setRows] = useState<string[]>([]);
  const [count, setCount] = useState(0);
  const boxRef = useRef<HTMLDivElement>(null);
  const nRef = useRef(1001);

  useEffect(() => {
    const id = window.setInterval(() => {
      const n = nRef.current;
      nRef.current += 1;
      const row = `#${n.toString().padStart(4, "0")} | ${USERS[Math.floor(Math.random() * USERS.length)]} | sha:${randHex(8)}… ✔`;
      setRows((r) => [...r.slice(-7), row]);
      setCount((c) => c + 1 + Math.floor(Math.random() * 3));
    }, 900);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const el = boxRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [rows]);

  return (
    <div className="flex h-full flex-col rounded-lg border border-emerald-900 bg-black/60 p-3 font-mono text-xs">
      <p className="mb-1 font-bold text-emerald-300">🗄️ DB — {target}:5432</p>
      <p className="mb-1 text-neutral-400">
        SELECT * FROM usuarios; <span className="text-amber-300">→ {count} registros</span>
      </p>
      <div ref={boxRef} className="flex-1 overflow-hidden text-neutral-300">
        {rows.map((r, i) => (
          <div key={i} className="truncate">▸ {r}</div>
        ))}
      </div>
    </div>
  );
}

// ---------- Mini terminal ----------
function MiniTerm() {
  const [log, setLog] = useState<string[]>(["payload console lista — escribe código y pulsa Enter"]);
  const [val, setVal] = useState("");
  const boxRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const el = boxRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [log]);

  const send = () => {
    if (!val.trim()) return;
    const resp = PAYLOADS[Math.floor(Math.random() * PAYLOADS.length)] + randHex(4);
    setLog((l) => [...l.slice(-9), `> ${val}`, resp]);
    setVal("");
  };

  return (
    <div className="flex h-full flex-col rounded-lg border border-emerald-900 bg-black/60 p-3 font-mono text-xs">
      <p className="mb-1 font-bold text-emerald-300">⌨️ PAYLOAD — escribe código</p>
      <div ref={boxRef} className="mb-1 flex-1 overflow-hidden text-neutral-300" onClick={() => inputRef.current?.focus()}>
        {log.map((l, i) => (
          <div key={i} className={l.startsWith(">") ? "text-white" : "truncate text-emerald-200/90"}>
            {l}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-1 border-t border-emerald-900 pt-1">
        <span className="text-emerald-300">$</span>
        <input
          ref={inputRef}
          value={val}
          onChange={(e) => setVal(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") send();
          }}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          aria-label="Mini terminal de intrusión"
          placeholder="nmap -sV …"
          className="w-full bg-transparent text-neutral-100 outline-none placeholder:text-neutral-600"
        />
      </div>
    </div>
  );
}

// ---------- Sala de operaciones: cada panel es una ventana única y movible ----------
type PanelKey = "vpn" | "map" | "db" | "term";

const PANELS: { key: PanelKey; label: string; seed: number }[] = [
  { key: "vpn", label: "🛡️ VPN", seed: 0 },
  { key: "map", label: "🗺️ MAPA", seed: 1 },
  { key: "db", label: "🗄️ DB", seed: 2 },
  { key: "term", label: "⌨️ PAYLOAD", seed: 3 },
];

export default function HackEmbed({ target, onClose }: Props) {
  const [visible, setVisible] = useState<Record<PanelKey, boolean>>({
    vpn: true,
    map: true,
    db: true,
    term: true,
  });
  const toggle = (k: PanelKey) => setVisible((v) => ({ ...v, [k]: !v[k] }));

  return (
    <>
      {visible.vpn && (
        <FloatWin title={`🛡️ VPN — túnel hacia ${target}`} seed={0} smart estW={420} onClose={() => toggle("vpn")}>
          <div className="h-52"><VpnPanel /></div>
        </FloatWin>
      )}
      {visible.map && (
        <FloatWin title={`🗺️ MAPA — objetivo ${target}`} seed={1} smart estW={420} onClose={() => toggle("map")}>
          <div className="h-52"><MapPanel target={target} /></div>
        </FloatWin>
      )}
      {visible.db && (
        <FloatWin title={`🗄️ DB — ${target}:5432`} seed={2} smart estW={420} onClose={() => toggle("db")}>
          <div className="h-52"><DbPanel target={target} /></div>
        </FloatWin>
      )}
      {visible.term && (
        <FloatWin title="⌨️ PAYLOAD — consola de código" seed={3} smart estW={420} onClose={() => toggle("term")}>
          <div className="h-52"><MiniTerm /></div>
        </FloatWin>
      )}

      {/* dock de la sala: muestra / oculta cada ventana */}
      <FloatWin title="🎛 SALA — intrusión" seed={4} width="w-auto" smart estW={320} onClose={onClose}>
        <div className="flex items-center gap-1.5 px-1 py-0.5">
          {PANELS.map((p) => (
            <Button
              key={p.key}
              size="sm"
              variant={visible[p.key] ? "solid" : "bordered"}
              color={visible[p.key] ? "success" : "default"}
              onPress={() => toggle(p.key)}
              className="font-mono text-[11px]"
            >
              {p.label}
            </Button>
          ))}
          <span className="ml-1 hidden font-mono text-[10px] text-neutral-500 lg:inline">
            ningún byte fue dañado · hacker stop para salir
          </span>
        </div>
      </FloatWin>
    </>
  );
}
