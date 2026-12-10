import { useCallback, useEffect, useRef, useState } from "react";
import FloatWin from "./FloatWin";

const PHOTOS = [
  "0ed8ff8c59.webp", "13f4df2f09.webp", "18c60f9fa4.webp", "1c2465bfbb.webp",
  "1cea4d43e0.webp", "1f97d74f8d.webp", "1f9f7f4370.webp", "1fa5620a6d.webp",
  "20700e482a.webp", "212c9835e9.webp", "22db7e4bc4.webp", "23c0bfbac3.webp",
  "24835cf06c.webp", "279c6d11ee.webp", "29a90c29d1.webp", "317bef9f9a.webp",
  "3ba205d0d5.webp", "460b783b8f.webp", "496e702ca3.webp", "60e9ff10bf.webp",
  "683e821ed8.webp", "6e74a7f93e.webp", "71118f7bdd.webp", "771a058d6f.webp",
  "7b796b7dc3.webp", "84e3c95f3c.webp", "887ad7bf0d.webp", "8c1d650aa4.webp",
  "9008df4a52.webp", "94182ab6ba.webp", "986433d6b5.webp", "a51eff20a6.webp",
  "aa873c04f1.webp", "ad726db562.webp", "b21e7f17cb.webp", "b975508de9.webp",
  "bccba84d2e.webp", "be440fb75f.webp", "c283021379.webp", "ca041acc18.webp",
  "ca8f613206.webp", "cb9538cf61.webp", "cf1b24dc96.webp", "d09bb58894.webp",
  "d0deeb7022.webp", "d1933d973d.webp", "d4989f0bfa.webp", "dabbee86b5.webp",
  "dca08db54e.webp", "e27ed4f89c.webp", "e3e793c7e9.webp", "e5558fc413.webp",
  "f5bd027d16.webp", "f5f10f7022.webp", "f6c67a97d7.webp", "fdfa5f3695.webp",
  "fef2306272.webp",
];

const NAMES = ["M. Chandía", "A. Sepúlveda", "N. Fuentes", "L. Romero", "E. Soto", "F. Iturra", "G. Villacura", "K. Cruz", "D. Paredes", "J. Tralalero"];
const LVLS = ["NIVEL-3", "NIVEL-5", "RESTRINGIDO", "NIVEL-1"];
const SEEN = ["San Joaquín", "Santiago Centro", "Duoc UC", "Metro U. de Chile", "Sala de profes ☕"];

const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

export interface FaceMatch {
  uid: string;
  name: string;
  level: string;
  seen: string;
  photo: string;
}

// ---------- Ventana 1: extracción de consulta ----------
function DbExtract({ table, match }: { table: string; match: FaceMatch | null }) {
  const [lines, setLines] = useState<string[]>([]);
  const [pct, setPct] = useState(0);
  const [rows, setRows] = useState<string[]>([]);
  const [count, setCount] = useState(0);
  const boxRef = useRef<HTMLDivElement>(null);
  const nRef = useRef(2001);
  const matchedRef = useRef<string | null>(null);

  useEffect(() => {
    const timers: number[] = [];
    const seq = [
      "» conectando a db-espejo:5432 … ✔",
      "» autenticando como ' OR '1'='1 … ✔ (el clásico nunca falla)",
      `» EXTRAYENDO CONSULTA: SELECT * FROM ${table};`,
    ];
    let i = 0;
    const step = () => {
      if (i < seq.length) {
        const line = seq[i];
        setLines((l) => [...l, line]);
        i += 1;
        timers.push(window.setTimeout(step, 550));
      } else {
        const id = window.setInterval(() => {
          setPct((p) => {
            const n = p + 2 + Math.floor(Math.random() * 5);
            if (n >= 100) {
              window.clearInterval(id);
              return 100;
            }
            return n;
          });
          const r = `#${nRef.current} | ${pick(NAMES)} | ${pick(LVLS)}`;
          nRef.current += 1;
          setRows((rs) => [...rs.slice(-6), r]);
          setCount((c) => c + 1);
        }, 380);
        timers.push(id);
      }
    };
    timers.push(window.setTimeout(step, 400));
    return () => {
      timers.forEach((t) => {
        window.clearTimeout(t);
        window.clearInterval(t);
      });
    };
  }, [table]);

  useEffect(() => {
    if (match && matchedRef.current !== match.uid) {
      matchedRef.current = match.uid;
      setRows((rs) => [...rs.slice(-6), `◉ MATCH FACIAL → ${match.uid} | ${match.name} ✔`]);
    }
  }, [match]);

  useEffect(() => {
    const el = boxRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [rows]);

  const done = pct >= 100;

  return (
    <div className="flex h-full flex-col font-mono text-xs">
      <div className="mb-1 text-neutral-300">
        {lines.map((l, i) => (
          <div key={i} className={l.includes("EXTRAYENDO") ? "font-bold text-amber-300" : ""}>{l}</div>
        ))}
      </div>
      <div className="mb-1 flex justify-between text-[11px] text-neutral-400">
        <span>extrayendo… 取出中</span>
        <span className="text-amber-300">{pct}% · {count} filas</span>
      </div>
      <div className="mb-1 h-2 overflow-hidden rounded bg-neutral-800">
        <div className={`h-full rounded transition-all ${done ? "bg-emerald-400" : "bg-amber-400"}`} style={{ width: `${pct}%` }} />
      </div>
      <div ref={boxRef} className="min-h-0 flex-1 overflow-hidden rounded-lg border border-amber-900 bg-black/60 p-2 text-[11px] leading-relaxed">
        {rows.map((r, i) => (
          <div key={i} className={r.startsWith("◉") ? "font-bold text-emerald-300" : "truncate text-neutral-300"}>
            ▸ {r}
          </div>
        ))}
      </div>
      {done && <p className="pt-1 text-emerald-300">✔ EXTRACCIÓN COMPLETA — {count} filas (de mentira) ☕</p>}
    </div>
  );
}

// ---------- Ventana 2: scan facial ----------
function FaceScan({ onMatch }: { onMatch: (m: FaceMatch) => void }) {
  const [idx, setIdx] = useState(() => Math.floor(Math.random() * PHOTOS.length));
  const [sim, setSim] = useState(11.2);
  const [phase, setPhase] = useState<"scan" | "match">("scan");
  const [info, setInfo] = useState<FaceMatch | null>(null);
  const timers = useRef<number[]>([]);

  const run = useCallback(() => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
    setPhase("scan");
    setInfo(null);
    setSim(9 + Math.random() * 8);
    let delay = 90;
    let last = -1;
    const step = () => {
      let n = Math.floor(Math.random() * PHOTOS.length);
      if (n === last) n = (n + 1) % PHOTOS.length;
      last = n;
      setIdx(n);
      setSim((s) => Math.min(99.9, s + 4 + Math.random() * 9));
      delay = Math.min(delay * 1.28, 700);
      if (delay < 690) {
        timers.current.push(window.setTimeout(step, delay));
      } else {
        timers.current.push(
          window.setTimeout(() => {
            const photo = PHOTOS[n];
            const m: FaceMatch = {
              uid: `UID-${photo.slice(0, 4).toUpperCase()}`,
              name: pick(NAMES),
              level: pick(LVLS),
              seen: pick(SEEN),
              photo,
            };
            setInfo(m);
            setSim(99.9);
            setPhase("match");
            onMatch(m);
          }, 500),
        );
      }
    };
    timers.current.push(window.setTimeout(step, 300));
  }, [onMatch]);

  useEffect(() => {
    run();
    return () => {
      timers.current.forEach((t) => window.clearTimeout(t));
    };
  }, [run]);

  return (
    <div className="flex h-full flex-col font-mono text-xs">
      <style>{`@keyframes scanY { 0% { top: 0; } 50% { top: calc(100% - 3px); } 100% { top: 0; } }`}</style>
      <div className="relative mb-1 min-h-0 flex-1 overflow-hidden rounded-lg border border-fuchsia-900 bg-black">
        <img
          key={PHOTOS[idx]}
          src={`/assets/uid_photos/${PHOTOS[idx]}`}
          alt="Rostro en comparación"
          onError={() => setIdx((i) => (i + 1) % PHOTOS.length)}
          className="h-full w-full object-cover object-top"
          draggable={false}
        />
        {phase === "scan" && (
          <div
            className="pointer-events-none absolute left-0 h-[3px] w-full bg-fuchsia-300 shadow-[0_0_12px_#e879f9]"
            style={{ animation: "scanY 1.6s ease-in-out infinite" }}
          />
        )}
        {phase === "match" && info && (
          <div className="pointer-events-none absolute inset-3 rounded border-2 border-emerald-400">
            <span className="absolute -top-6 left-0 whitespace-nowrap bg-black/70 px-1 text-[10px] font-bold text-emerald-300">
              ✔ MATCH {info.uid} · {sim.toFixed(1)}%
            </span>
          </div>
        )}
        {phase === "scan" && (
          <div className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-black/70 px-2 text-[10px] text-fuchsia-300">
            COMPARANDO… {sim.toFixed(1)}%
          </div>
        )}
      </div>
      {phase === "match" && info ? (
        <div className="rounded-lg border border-emerald-700 bg-black/60 p-1.5 text-[11px] leading-snug">
          <span className="font-bold text-emerald-300">{info.name}</span>
          <span className="text-neutral-400"> · {info.uid} · {info.level}</span>
          <br />
          <span className="text-neutral-500">última vez: {info.seen}</span>
          <button onClick={run} className="ml-2 rounded border border-fuchsia-700 px-2 py-0.5 text-[10px] text-fuchsia-300 hover:bg-fuchsia-950">
            ↻ reescanear
          </button>
        </div>
      ) : (
        <p className="text-[10px] text-neutral-500">barriendo galería: rápido → lento, como toda buena comparación 😎</p>
      )}
      <p className="pt-0.5 text-[9px] text-neutral-600">rostros generados por IA · material demostrativo</p>
    </div>
  );
}

// ---------- Operación -i: dos ventanas únicas ----------
export default function HackerIEmbed({ table, onClose }: { table: string; onClose: () => void }) {
  const [match, setMatch] = useState<FaceMatch | null>(null);

  return (
    <>
      <FloatWin title={`🗄️ SQLi — extrayendo ${table}`} seed={8} smart estW={420} onClose={onClose}>
        <div className="h-60"><DbExtract table={table} match={match} /></div>
      </FloatWin>
      <FloatWin title="📸 SCAN FACIAL — comparando rostros" seed={9} smart estW={440} onClose={onClose}>
        <div className="h-60"><FaceScan onMatch={setMatch} /></div>
      </FloatWin>
    </>
  );
}
