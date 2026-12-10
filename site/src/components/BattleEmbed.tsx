import FloatWin from "./FloatWin";

export interface BattleService {
  code: string;
  name: string;
  hostile: boolean;
  alive: boolean;
}

export type BattleResult = "won" | "lost" | null;

interface Props {
  services: BattleService[];
  timeLeft: number;
  result: BattleResult;
  onClose: () => void;
}

const NAMES = [
  "nginx-proxy",
  "db-replica",
  "auth-gateway",
  "cache-redis",
  "vpn-tunnel",
  "cafe-api",
  "cron-backup",
  "kernel-guard",
  "backdoor-x",
  "miner-shadow",
  "botnet-relay",
  "log-wiper",
  "dns-spoof",
  "payload-host",
];

const HEX = "0123456789ABCDEF";

export function makeBattle(): BattleService[] {
  const names = [...NAMES].sort(() => Math.random() - 0.5).slice(0, 8);
  const used = new Set<string>();
  const hostileCount = 3 + Math.floor(Math.random() * 2); // 3 o 4
  const hostileIdx = new Set<number>();
  while (hostileIdx.size < hostileCount) hostileIdx.add(Math.floor(Math.random() * names.length));
  return names.map((name, i) => {
    let code = "";
    do {
      code = Array.from({ length: 4 }, () => HEX[Math.floor(Math.random() * 16)]).join("");
    } while (used.has(code));
    used.add(code);
    return { code, name, hostile: hostileIdx.has(i), alive: true };
  });
}

export default function BattleEmbed({ services, timeLeft, result, onClose }: Props) {
  const hostile = services.filter((s) => s.hostile);
  const remaining = hostile.filter((s) => s.alive).length;
  const killed = hostile.length - remaining;
  const urgent = timeLeft <= 10 && !result;

  return (
    <FloatWin
      title="⚠️ AMENAZA DETECTADA — neutralízala"
      seed={5}
      width="w-[min(94vw,540px)]"
      smart
      estW={540}
      borderClass={result === "lost" ? "border-rose-500" : result === "won" ? "border-emerald-400" : "border-amber-400"}
      onClose={onClose}
    >
      <div className="p-1 font-mono text-xs">
        {/* timer */}
        <div className="mb-2 flex items-center justify-between rounded-lg border border-neutral-800 bg-black/60 px-4 py-2">
          <div>
            <p className="text-[10px] text-neutral-500">TIEMPO RESTANTE</p>
            <p className={`text-3xl font-extrabold ${urgent || result === "lost" ? "animate-pulse text-rose-400" : "text-amber-300"}`}>
              0:{timeLeft.toString().padStart(2, "0")}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[10px] text-neutral-500">HOSTILES</p>
            <p className="text-3xl font-extrabold text-rose-400">
              {remaining}<span className="text-sm text-neutral-500">/{hostile.length}</span>
            </p>
          </div>
        </div>
        <div className="mb-2 h-1.5 overflow-hidden rounded bg-neutral-800">
          <div
            className={`h-full rounded transition-all ${result === "won" ? "bg-emerald-400" : "bg-rose-500"}`}
            style={{ width: `${hostile.length ? (killed / hostile.length) * 100 : 0}%` }}
          />
        </div>

        {/* resultado */}
        {result === "won" && (
          <div className="mb-2 rounded-lg border border-emerald-500 bg-emerald-950 px-3 py-2 text-center font-bold text-emerald-300">
            🏆 AMENAZA NEUTRALIZADA — servidor a salvo (esta vez)
          </div>
        )}
        {result === "lost" && (
          <div className="mb-2 rounded-lg border border-rose-500 bg-rose-950 px-3 py-2 text-center font-bold text-rose-300">
            💀 TIEMPO AGOTADO — el servidor finge estar comprometido
          </div>
        )}

        {/* servicios */}
        <div className="grid max-h-56 gap-1 overflow-y-auto">
          {services.map((s) => (
            <div
              key={s.code}
              className={`flex items-center gap-2 rounded border px-2 py-1.5 ${
                !s.alive
                  ? "border-neutral-800 bg-black/40 opacity-50"
                  : s.hostile
                    ? "animate-pulse border-rose-500 bg-rose-950/60"
                    : "border-neutral-800 bg-black/60"
              }`}
            >
              <span className={`font-bold ${!s.alive ? "text-neutral-500 line-through" : "text-white"}`}>
                {s.code}
              </span>
              <span className="truncate text-neutral-400">{s.name}</span>
              <span
                className={`ml-auto shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold ${
                  !s.alive
                    ? "bg-neutral-800 text-neutral-500"
                    : s.hostile
                      ? "bg-rose-600 text-white"
                      : "bg-emerald-900 text-emerald-300"
                }`}
              >
                {!s.alive ? "✖ MUERTO" : s.hostile ? "☠ HOSTIL" : "✔ OK"}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-2 text-center text-[11px] text-neutral-500">
          mátalos desde la terminal: <span className="font-bold text-amber-300">kill -9 CÓDIGO</span>
          {" · "}cuidado: los verdes quitan 3s 🔥
        </p>
      </div>
    </FloatWin>
  );
}
