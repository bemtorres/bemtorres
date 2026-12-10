import { useCallback, useEffect, useRef, useState } from "react";
import { HeroUIProvider, Button, Card, CardHeader, CardBody } from "@heroui/react";
import HackEmbed from "./HackEmbed";
import ScanEmbed from "./ScanEmbed";
import BlueScreen from "./BlueScreen";
import BattleEmbed, { makeBattle, type BattleService, type BattleResult } from "./BattleEmbed";
import CamViewer from "./CamViewer";
import HackerIEmbed from "./HackerI";
import { sfx, setSound } from "./sound";
import Takeover, { FLAG, DEADLINE } from "./Takeover";

type Phase = "boot" | "login-user" | "login-pass" | "shell";

interface Line {
  text: string;
  tone: "sys" | "ok" | "echo" | "out" | "err" | "dim";
}

const BOOT_LINES: string[] = [
  "CaféOS v2.8.10 — kernel 6.9-cafeycodigo ☕",
  "[  OK  ] Montado /dev/cafe0 en /taza",
  "[  OK  ] Lógica de programación ............ cargada",
  "[  OK  ] Rutas de aprendizaje: 28 módulos listos",
  "[  OK  ] IA conectada (con criterio ✓)",
  "[  OK  ] Red docente: Santo Tomás · Duoc UC · INACAP",
  "[  OK  ] Productos vivos: cafeycodigo · sara3a · puntoevento",
  "Terminal lista. Todo simulado, nada se romperá.",
];

const HELP_LINES: string[] = [
  "Comandos disponibles:",
  "  help ................. muestra esta ayuda",
  "  whoami ............... ¿quién es el dueño de esta terminal?",
  "  about ................ bio corta de Benjamín",
  "  skills ............... habilidades",
  "  projects ............. proyectos vivos",
  "  ls ................... lista archivos del home",
  "  cat <archivo> ........ lee un archivo (prueba: cat mision.txt)",
  "  echo <texto> ......... repite lo que escribas",
  "  coffee ............... sirve un café virtual",
  "  date ................. fecha del sistema",
  "  apt install hacker ... instala el paquete hacker (pruébalo)",
  "  pacman -S hacker ..... lo mismo, pero estilo arch 😎",
  "  hacker start ......... ACTIVA EL MODO HACKER 💀",
  "  hacker -ip <ip> ...... abre consola de intrusión visual 🗺️",
  "  hacker -url <web> .... escanea y 'descarga' una página 🌐",
  "  hacker extract ....... extracción: 50% sale mal 😱",
  "  hacker -cam start .... activa el visor de cámara 📷",
  "  hacker -cam stop ..... apaga la cámara",
  "  hacker -i [tabla] .... inyección SQL + scan facial 📸",
  "  kill -9 <código> ..... mata servicios hostiles en batalla",
  "  mute / sonido ...... silencia o activa el 8-bit 🔊",
  "  cd / pwd / TAB ...... navega el home y autocompleta como bash",
  "  hacker stop .......... vuelve a la normalidad",
  "  clear ................ limpia la pantalla",
  "  exit ................. cierra la terminal",
];

const COMMANDS = [
  "help", "whoami", "about", "skills", "projects", "ls", "cat", "cd", "pwd",
  "echo", "coffee", "date", "sudo", "rm", "apt", "pacman", "hacker", "kill",
  "mute", "sonido", "sound", "clear", "cls", "exit", "quit",
];
const HACKER_SUBS = ["start", "stop", "status", "-ip", "-url", "-cam", "-i", "extract"];
const FILES = ["mision.txt", "perfil.txt"];
const DIRS = ["cursos/", "proyectos/", "cafe-prohibido/"];

function runCommand(raw: string, user: string): Line[] {
  const [cmd, ...rest] = raw.trim().split(/\s+/);
  const arg = rest.join(" ");
  const out = (lines: string[], tone: Line["tone"] = "out"): Line[] =>
    lines.map((text) => ({ text, tone }));

  switch ((cmd || "").toLowerCase()) {
    case "":
      return [];
    case "help":
      return out(HELP_LINES);
    case "whoami":
      return out([user === "invitado" ? "invitado (pero con café en mano ☕)" : `${user} — futuro programador`]);
    case "about":
      return out([
        "Benjamín Mora Torres — Ingeniero en Informática y docente.",
        "Enseña lógica, criterio e IA aplicada en Santiago, Chile.",
        "Creador de cafeycodigo.org · Cofundador de SARA 3A y PuntoEvento.",
      ]);
    case "skills":
      return out([
        "💻 python · javascript · java · c++ · php · html/css · kotlin · c# · ruby",
        "🤖 prompts con criterio · chatbots · OpenAI API · automatización",
        "🏫 diseño instruccional · sql/nosql · git · linux · scrum · c4/4+1",
      ]);
    case "projects":
      return out([
        "☕ cafeycodigo.org — 28+ cursos gratis de programación",
        "💜 sara3a.cl — acompañamiento e inclusión educativa",
        "🪙 puntoevento.cl — puntos + eventos corporativos",
      ]);
    case "ls":
      return out(["perfil.txt  mision.txt  cursos/  proyectos/  cafe-prohibido/"]);
    case "cat":
      if (arg === "mision.txt")
        return out(['"hacer la programación accesible para todos"']);
      if (arg === "perfil.txt")
        return out(["Benjamín Mora Torres", "Docente en Informática — Santiago, CL"]);
      if (!arg) return out(["uso: cat <archivo>  (prueba: cat mision.txt)"], "err");
      return out([`cat: ${arg}: no existe… como tus excusas para no practicar 😄`], "err");
    case "echo":
      return out([arg]);
    case "coffee":
      return out(["      ( (", "       ) )", "    .-------.", "    | ☕ |  ]  ← servido. A programar.", "    |       |", "    '-------'"]);
    case "date":
      return out([new Date().toString()]);
    case "mute":
      setSound(false);
      return out(["🔇 sonido desactivado. Silencio de biblioteca…"]);
    case "sonido":
    case "sound":
      if (arg === "off") {
        setSound(false);
        return out(["🔇 sonido desactivado."]);
      }
      setSound(true);
      sfx.ok();
      return out(["🔊 sonido 8-bit activado. Que se escuche el chiptune 🎮"]);
    case "sudo":
      return out(["Permiso denegado: ni con sudo pasas sin un café primero. ☕"], "err");
    case "rm":
      return out(["Ni lo intentes. Esta terminal es de mentira y tus archivos están a salvo. 🛡️"], "err");
    case "clear":
    case "cls":
      return [{ text: "__CLEAR__", tone: "sys" }];
    case "exit":
    case "quit":
      return [{ text: "__EXIT__", tone: "sys" }];
    default:
      return out([`comando no encontrado: ${cmd} — escribe 'help' para jugar`], "err");
  }
}

const toneClass: Record<Line["tone"], string> = {
  sys: "text-amber-300",
  ok: "text-emerald-300",
  echo: "text-white",
  out: "text-neutral-200",
  err: "text-rose-300",
  dim: "text-neutral-500",
};

// ---- instalador falso del paquete "hacker" ----
const CJK =
  "アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789黑客代码矩阵系统入侵访问解密防火墙病毒数据成功警告错误连接服务器终端密码用户流01";

function randCjk(n: number): string {
  let s = "";
  for (let k = 0; k < n; k += 1) s += CJK[Math.floor(Math.random() * CJK.length)];
  return s;
}

function bar(pct: number): string {
  const filled = Math.round(pct / 5);
  return `[${"█".repeat(filled)}${"░".repeat(20 - filled)}] ${pct}%`;
}

function isInstallCmd(raw: string): "apt" | "pacman" | null {
  const t = raw.trim().toLowerCase();
  if (/^apt(-get)?\s+install\s+hacker\b/.test(t)) return "apt";
  if (/^pacman(\s+-S)?\s+hacker\b/.test(t)) return "pacman";
  return null;
}

function buildInstallSeq(kind: "apt" | "pacman"): { text: string; tone: Line["tone"]; delay: number }[] {
  const head =
    kind === "apt"
      ? [
        { text: "Leyendo lista de paquetes... Hecho", tone: "sys" as const, delay: 250 },
        { text: "Creando árbol de dependencias... Hecho", tone: "sys" as const, delay: 300 },
        { text: "Se instalará el paquete: hacker_2.8.10_amd64.deb ☕", tone: "ok" as const, delay: 350 },
      ]
      : [
        { text: "resolviendo dependencias...", tone: "sys" as const, delay: 250 },
        { text: "buscando paquetes en conflicto...", tone: "sys" as const, delay: 300 },
        { text: ":: Se instalará hacker-2.8.10 😎 ¿continuar? [S/n] S", tone: "ok" as const, delay: 350 },
      ];
  const dl: { text: string; tone: Line["tone"]; delay: number }[] = [];
  const steps = [5, 17, 34, 52, 71, 88, 100];
  steps.forEach((p, i) => {
    const mirror = kind === "apt" ? `http://cafe.archive.org/hacker_${randCjk(4)}.deb` : `:: hacker-2.8.10.pkg.tar.zst ${randCjk(6)}`;
    dl.push({
      text: `${mirror}\n  ${bar(p)}  ${randCjk(14 + i * 3)}`,
      tone: "out",
      delay: 320 + Math.random() * 300,
    });
  });
  return [
    ...head,
    ...dl,
    { text: "Desempaquetando hacker ... 黑客模式準備完了", tone: "ok", delay: 400 },
    { text: "Configurando hacker (2.8.10) ... アクセス許可 🔓", tone: "ok", delay: 350 },
  ];
}

// ---- lluvia matrix para el modo hacker ----
const MATRIX_CHARS = "アイウエオカキクケコサシスセソ0123456789黑客矩阵入侵解密$#@%&";

function HackerRain() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const font = 16;
    let cols = 0;
    let drops: number[] = [];
    const reset = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      cols = Math.max(Math.floor(canvas.width / font), 1);
      drops = Array.from({ length: cols }, () => Math.random() * -60);
    };
    reset();
    window.addEventListener("resize", reset);
    let raf = 0;
    const draw = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.09)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.font = `${font}px monospace`;
      for (let i = 0; i < cols; i += 1) {
        const ch = MATRIX_CHARS[Math.floor(Math.random() * MATRIX_CHARS.length)];
        const isHead = Math.random() > 0.96;
        ctx.fillStyle = isHead ? "#e6ffe6" : "#00ff41";
        ctx.fillText(ch, i * font, drops[i] * font);
        if (drops[i] * font > canvas.height && Math.random() > 0.976) drops[i] = 0;
        else drops[i] += 1;
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", reset);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[80] bg-black/80" aria-hidden="true">
      <canvas ref={ref} className="h-full w-full" />
      <div className="absolute left-4 top-4 font-mono text-sm text-emerald-300">
        💀 MODO HACKER — 黑客模式 — escribe <span className="font-bold">hacker stop</span> en la terminal
      </div>
    </div>
  );
}

export default function TerminalWidget() {
  const [open, setOpen] = useState(false);
  const [min, setMin] = useState(false);
  const [lines, setLines] = useState<Line[]>([]);
  const [phase, setPhase] = useState<Phase>("boot");
  const [user, setUser] = useState("invitado");
  const [cwd, setCwd] = useState("~");
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [dragging, setDragging] = useState(false);
  const [installed, setInstalled] = useState(false);
  const [hackerMode, setHackerMode] = useState(false);
  const [hackTarget, setHackTarget] = useState<string | null>(null);
  const [scanTarget, setScanTarget] = useState<string | null>(null);
  const [battle, setBattle] = useState<{ services: BattleService[]; timeLeft: number; result: BattleResult } | null>(null);
  const [camOn, setCamOn] = useState(false);
  const [injectTable, setInjectTable] = useState<string | null>(null);
  const [bsod, setBsod] = useState(false);
  const [taken, setTaken] = useState(false);
  const battleRef = useRef<{ services: BattleService[]; timeLeft: number; result: BattleResult } | null>(null);
  battleRef.current = battle;

  // Si la página quedó tomada (caché), se muestra al cargar — sobrevive al F5
  useEffect(() => {
    if (typeof window !== "undefined" && window.localStorage.getItem(FLAG) === "1") {
    setTaken(true);
    setBsod(false);
    }
  }, []);
  const [busy, setBusy] = useState(false);

  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const winRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ sx: number; sy: number; ox: number; oy: number } | null>(null);
  const timers = useRef<number[]>([]);

  const push = (batch: Line[]) =>
    setLines((prev) => {
      if (batch.some((l) => l.text === "__CLEAR__")) return [];
      return [...prev, ...batch];
    });

  // Secuencia de arranque simulada
  useEffect(() => {
    if (!open) return;
    setLines([]);
    setPhase("boot");
    setUser("invitado");
    setValue("");
    setBusy(false);
    sfx.boot();
    let i = 0;
    const step = () => {
      if (i < BOOT_LINES.length) {
        const line = BOOT_LINES[i];
        push([{ text: line, tone: line.startsWith("[  OK") ? "ok" : "sys" }]);
        i += 1;
        timers.current.push(window.setTimeout(step, 130 + Math.random() * 220));
      } else {
        push([{ text: "", tone: "dim" }]);
        push([{ text: "cafeycodigo login:", tone: "echo" }]);
        setPhase("login-user");
      }
    };
    timers.current.push(window.setTimeout(step, 350));
    return () => {
      timers.current.forEach((t) => window.clearTimeout(t));
      timers.current = [];
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open ]);

  // Auto-scroll
  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines, min]);

  // Timer de la batalla (30 segundos)
  useEffect(() => {
    if (!battle || battle.result) return;
    if (battle.timeLeft <= 0) {
      setBattle((b) => (b && !b.result ? { ...b, result: "lost" } : b));
      push([
        { text: "⏰ TIEMPO AGOTADO", tone: "err" },
        { text: "el servidor finge estar comprometido… la amenaza se ríe en binario 💀", tone: "err" },
        { text: "preparando reinicio de emergencia…", tone: "sys" },
      ]);
      sfx.defeat();
      timers.current.push(
        window.setTimeout(() => {
          if (battleRef.current && battleRef.current.result === "lost") {
            setBsod(true);
            sfx.bsod();
          }
        }, 2200),
      );
      return;
    }
    const id = window.setTimeout(() => {
      setBattle((b) => (b && !b.result ? { ...b, timeLeft: b.timeLeft - 1 } : b));
    }, 1000);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [battle]);

  const focusInput = () => inputRef.current?.focus();

  const promptLabel =
    phase === "login-user"
      ? "login:"
      : phase === "login-pass"
        ? "Password:"
        : `${hackerMode ? "🔓 " : ""}${user}@cafeycodigo:${cwd}$`;

  const submit = () => {
    if (busy) return;
    const cmd = value;
    setValue("");
    setHistIdx(-1);

    if (phase === "login-user") {
      const name = cmd.trim() || "invitado";
      setUser(name);
      push([{ text: `cafeycodigo login: ${name}`, tone: "dim" }]);
      push([{ text: "Password:", tone: "echo" }]);
      setPhase("login-pass");
      return;
    }
    if (phase === "login-pass") {
      push([{ text: "Password: ••••••••", tone: "dim" }]);
      push([{ text: `Bienvenido, ${user}. Sesión simulada iniciada. Escribe 'help'.`, tone: "sys" }]);
      setPhase("shell");
      sfx.login();
      return;
    }
    // shell
    push([{ text: `${hackerMode ? "🔓 " : ""}${user}@cafeycodigo:${cwd}$ ${cmd}`, tone: "echo" }]);
    if (cmd.trim()) setHistory((h) => [cmd, ...h].slice(0, 50));

    // instalador falso del paquete hacker
    const installKind = isInstallCmd(cmd);
    if (installKind) {
      if (installed) {
        push([{ text: "hacker ya está instalado. Prueba: hacker start 💀", tone: "sys" }]);
        return;
      }
      setBusy(true);
      let t = 150;
      buildInstallSeq(installKind).forEach((s) => {
        t += s.delay;
        timers.current.push(window.setTimeout(() => push([{ text: s.text, tone: s.tone }]), t));
      });
      timers.current.push(
        window.setTimeout(() => {
          push([{ text: "✔ hacker instalado correctamente. Escribe 'hacker start' 💀", tone: "ok" }]);
          setInstalled(true);
          setBusy(false);
          sfx.install();
        }, t + 250),
      );
      return;
    }

    // modo hacker
    const low = cmd.trim().toLowerCase();
    if (low === "hacker" || low === "hacker status") {
      push([
        {
          text: installed
            ? `paquete hacker: INSTALADO ✔ · modo: ${hackerMode ? "ACTIVO 💀" : "inactivo"} — usa 'hacker start' / 'hacker stop'`
            : "paquete hacker: NO instalado — ejecuta 'apt install hacker' primero",
          tone: "sys",
        },
      ]);
      return;
    }
    if (low === "hacker start") {
      if (!installed) {
        push([{ text: "hacker no instalado. Ejecuta primero: apt install hacker", tone: "err" }]);
        return;
      }
      if (hackerMode) {
        push([{ text: "el modo hacker YA está activo. Para salir: hacker stop", tone: "sys" }]);
        return;
      }
      setHackerMode(true);
      sfx.matrix();
      push([
        { text: ">> ACCESO TOTAL // 黑客入侵成功", tone: "ok" },
        { text: ">> cifrado roto · firewalls decorativos · café IV intravenoso ☕", tone: "ok" },
        { text: "💀 MODO HACKER ACTIVADO — escribe 'hacker stop' para salir", tone: "sys" },
      ]);
      return;
    }
    if (low === "hacker stop") {
      if (!hackerMode) {
        push([{ text: "el modo hacker no está activo. Tranquilo, nadie te vio. 😎", tone: "sys" }]);
        return;
      }
      setHackerMode(false);
      setHackTarget(null);
      setScanTarget(null);
      setBattle(null);
      setCamOn(false);
      setInjectTable(null);
      push([
        { text: ">> cerrando puertos... ノイズ除去 ... listo", tone: "ok" },
        { text: "MODO HACKER desactivado. Volvemos a la normalidad. ☕", tone: "sys" },
      ]);
      return;
    }
    const iMatch = low.match(/^hacker\s+-i\s*(\S+)?$/);
    if (iMatch) {
      const table = iMatch[1] || "usuarios";
      if (!installed) {
        push([{ text: "hacker no instalado. Ejecuta primero: apt install hacker", tone: "err" }]);
        return;
      }
      setHackerMode(true);
      setInjectTable(table);
      push([
        { text: `>> inyectando en tabla '${table}'… 💉`, tone: "ok" },
        { text: ">> abriendo extracción + scan facial… 顔認証中", tone: "ok" },
      ]);
      return;
    }
    const ipMatch = low.match(/^hacker\s+-ip\s*(.*)$/);
    const urlMatch = low.match(/^hacker\s+-url\s*(.*)$/);
    if (urlMatch) {
      const raw = urlMatch[1].trim();
      if (!installed) {
        push([{ text: "hacker no instalado. Ejecuta primero: apt install hacker", tone: "err" }]);
        return;
      }
      if (!raw) {
        push([{ text: "uso: hacker -url <web>  (ej: hacker -url cafeycodigo.org)", tone: "err" }]);
        return;
      }
      const url = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
      setHackerMode(true);
      setScanTarget(url);
      push([
        { text: `>> objetivo web fijado: ${url} 🎯`, tone: "ok" },
        { text: ">> abriendo escáner visual + descarga simulada… 取得中", tone: "ok" },
        { text: "💀 MODO HACKER + escáner activos — 'hacker stop' para salir", tone: "sys" },
      ]);
      return;
    }
    const camMatch = low.match(/^hacker\s+-cam\s*(.*)$/);
    if (camMatch) {
      const sub = camMatch[1].trim();
      if (sub === "start") {
        if (!installed) {
          push([{ text: "hacker no instalado. Ejecuta primero: apt install hacker", tone: "err" }]);
          return;
        }
        if (camOn) {
          push([{ text: "la cámara YA está activa. Sonríe 📷", tone: "sys" }]);
          return;
        }
        setHackerMode(true);
        setCamOn(true);
        push([
          { text: ">> accediendo a /dev/video0 … ✔", tone: "ok" },
          { text: "📷 VISOR DE CÁMARA activado — 'hacker -cam stop' para apagar", tone: "sys" },
        ]);
        return;
      }
      if (sub === "stop") {
        if (!camOn) {
          push([{ text: "la cámara no está activa. Nadie te estaba mirando… o sí 👀", tone: "sys" }]);
          return;
        }
        setCamOn(false);
        push([{ text: "📷 visor apagado. Vuelves a ser invisible (casi).", tone: "sys" }]);
        return;
      }
      push([{ text: "uso: hacker -cam <start|stop>", tone: "err" }]);
      return;
    }
    if (ipMatch) {
      const ip = ipMatch[1].trim();
      if (!installed) {
        push([{ text: "hacker no instalado. Ejecuta primero: apt install hacker", tone: "err" }]);
        return;
      }
      if (!ip) {
        push([{ text: "uso: hacker -ip <dirección>  (ej: hacker -ip 192.168.1.1)", tone: "err" }]);
        return;
      }
      setHackerMode(true);
      setHackTarget(ip);
      push([
        { text: `>> objetivo fijado: ${ip} 🎯`, tone: "ok" },
        { text: ">> abriendo consola de intrusión visual… 黑客接続中", tone: "ok" },
        { text: "💀 MODO HACKER + intrusión activos — 'hacker stop' para salir", tone: "sys" },
      ]);
      return;
    }

    // extracción con final aleatorio: 50% sale mal y desata la batalla
    if (low === "hacker extract") {
      if (!installed) {
        push([{ text: "hacker no instalado. Ejecuta primero: apt install hacker", tone: "err" }]);
        return;
      }
      if (battle && !battle.result) {
        push([{ text: "ya hay una batalla en curso — mátalos con kill -9 <código>", tone: "err" }]);
        return;
      }
      push([{ text: ">> extrayendo paquete secreto del servidor espejo…", tone: "sys" }]);
      if (Math.random() < 0.5) {
        push([
          { text: ">> conectando… ✔ · descargando… ██████████ 100%", tone: "ok" },
          { text: "✔ extracción limpia. Botín: 3 recetas de café + 1 cheat-sheet de linux ☕", tone: "ok" },
        ]);
        sfx.ok();
      } else {
        setHackerMode(true);
        setBattle({ services: makeBattle(), timeLeft: 30, result: null });
        push([
          { text: "⚠ ¡FALLO ALEATORIO! la operación salió mal (mala suerte 🎲)", tone: "err" },
          { text: "⚠ AMENAZA DETECTADA: procesos hostiles en el servidor", tone: "err" },
          { text: "⚠ Tienes 30 segundos: mata los ROJOS con kill -9 <código>. ¡Los verdes quitan tiempo!", tone: "sys" },
        ]);
      }
      return;
    }

    // matar procesos en batalla
    const killMatch = low.match(/^kill\s+-9\s*(\S+)?$/);
    if (killMatch) {
      if (!battle || battle.result) {
        push([{ text: "nada que matar… por ahora 😇", tone: "sys" }]);
        return;
      }
      const code = (killMatch[1] || "").toUpperCase();
      if (!code) {
        push([{ text: "uso: kill -9 <código>  (mira los códigos rojos de la ventana)", tone: "err" }]);
        return;
      }
      const svc = battle.services.find((s) => s.code === code && s.alive);
      if (!svc) {
        push([{ text: `proceso ${code} no encontrado (¿ya murió o nunca existió?)`, tone: "err" }]);
        return;
      }
      const next = battle.services.map((s) => (s.code === code ? { ...s, alive: false } : s));
      if (!svc.hostile) {
        setBattle({ services: next, timeLeft: Math.max(battle.timeLeft - 3, 0), result: null });
        push([{ text: `💥 ¡FUEGO AMIGO! ${code} era legítimo. -3 segundos`, tone: "err" }]);
        sfx.error();
        return;
      }
      const rest = next.filter((s) => s.hostile && s.alive).length;
      if (rest === 0) {
        setBattle({ services: next, timeLeft: battle.timeLeft, result: "won" });
        push([
          { text: `☠ ${code} neutralizado.`, tone: "ok" },
          { text: "🏆 AMENAZA NEUTRALIZADA — servidor a salvo (esta vez)", tone: "ok" },
          { text: "Botín: acceso root de mentira + café gratis ☕", tone: "sys" },
        ]);
        sfx.victory();
      } else {
        setBattle({ ...battle, services: next });
        push([{ text: `☠ ${code} neutralizado. Quedan ${rest} hostiles. ¡Corre!`, tone: "ok" }]);
        sfx.ok();
      }
      return;
    }

    // navegación simulada del home
    if (low === "pwd") {
      push([{ text: `/home/${user}${cwd === "~" ? "" : cwd.slice(1)}`, tone: "out" }]);
      return;
    }
    if (low === "cd" || low.startsWith("cd ")) {
      const arg = (low === "cd" ? "" : low.slice(3).trim()).replace(/\/$/, "");
      if (!arg || arg === "~" || arg === "/") {
        setCwd("~");
        push([{ text: "~", tone: "dim" }]);
        return;
      }
      if (arg === "..") {
        if (cwd === "~") push([{ text: "ya estás en ~ (aquí no hay sótano)", tone: "sys" }]);
        else {
          setCwd("~");
          push([{ text: "~", tone: "dim" }]);
        }
        return;
      }
      if (arg === "cafe-prohibido") {
        push([{ text: "🔒 cafe-prohibido: necesitas café nivel 5. Acceso denegado.", tone: "err" }]);
        sfx.error();
        return;
      }
      if (arg === "cursos" || arg === "proyectos") {
        if (cwd !== "~") {
          push([{ text: `cd: ${arg}: no existe aquí (prueba 'cd ..' primero)`, tone: "err" }]);
          return;
        }
        setCwd(`~/${arg}`);
        push([{ text: `~/${arg}`, tone: "dim" }]);
        sfx.ok();
        return;
      }
      push([{ text: `cd: ${arg}: no existe`, tone: "err" }]);
      sfx.error();
      return;
    }

    const result = runCommand(cmd, user);
    if (result.some((l) => l.text === "__EXIT__")) {
      setHackerMode(false);
      setHackTarget(null);
      setScanTarget(null);
      setBattle(null);
      setCamOn(false);
      setInjectTable(null);
      setOpen(false);
      setPos(null);
      return;
    }
    push(result);
    if (result.some((l) => l.tone === "err")) sfx.error();
    else if (result.length > 0) sfx.ok();
  };

  // ---- autocompletado estilo bash con TAB ----
  const doTab = () => {
    const trailing = value.endsWith(" ");
    const toks = value.trim() === "" ? [] : value.trim().split(/\s+/);
    let pool: string[];
    let frag: string;
    let head: string;
    if (toks.length === 0) {
      pool = COMMANDS;
      frag = "";
      head = "";
    } else if (toks.length === 1 && !trailing) {
      pool = COMMANDS;
      frag = toks[0];
      head = "";
    } else {
      const first = toks[0].toLowerCase();
      const argPos = trailing ? toks.length : toks.length - 1;
      frag = trailing ? "" : toks[toks.length - 1];
      head = (trailing ? toks : toks.slice(0, -1)).join(" ");
      if (first === "cat" && argPos === 1) pool = FILES;
      else if (first === "cd" && argPos === 1) pool = [...DIRS, "..", "~"];
      else if (first === "hacker" && argPos === 1) pool = HACKER_SUBS;
      else if (first === "hacker" && argPos === 2 && toks[1] === "-cam") pool = ["start", "stop"];
      else if (first === "kill" && argPos === 2 && toks[1] === "-9")
        pool = battle && !battle.result ? battle.services.filter((s) => s.alive).map((s) => s.code) : [];
      else pool = [];
    }
    const lower = frag.toLowerCase();
    const matches = pool.filter((p) => p.toLowerCase().startsWith(lower));
    if (matches.length === 0) {
      sfx.error();
      return;
    }
    if (matches.length === 1) {
      setValue(`${head ? `${head} ` : ""}${matches[0]} `);
      sfx.key();
      return;
    }
    const lows = matches.map((m) => m.toLowerCase());
    let cp = lows[0];
    for (const m of lows.slice(1)) {
      let i = 0;
      while (i < cp.length && i < m.length && cp[i] === m[i]) i += 1;
      cp = cp.slice(0, i);
    }
    const completed = matches[0].slice(0, cp.length);
    if (completed.length > frag.length) {
      setValue(`${head ? `${head} ` : ""}${completed}`);
      sfx.key();
    } else {
      push([{ text: matches.join("    "), tone: "dim" }]);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Tab") {
      e.preventDefault();
      doTab();
      return;
    }
    if (e.key.length === 1) sfx.key();
    if (e.key === "Enter") submit();
    else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!history.length) return;
      const next = Math.min(histIdx + 1, history.length - 1);
      setHistIdx(next);
      setValue(history[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (histIdx <= 0) {
        setHistIdx(-1);
        setValue("");
      } else {
        const next = histIdx - 1;
        setHistIdx(next);
        setValue(history[next]);
      }
    }
  };

  // ---- arrastre ----
  const startDrag = (e: React.PointerEvent) => {
    if (!winRef.current) return;
    const rect = winRef.current.getBoundingClientRect();
    const ox = pos ? pos.x : rect.left;
    const oy = pos ? pos.y : rect.top;
    setPos({ x: ox, y: oy });
    dragRef.current = { sx: e.clientX, sy: e.clientY, ox, oy };
    setDragging(true);
  };

  useEffect(() => {
    if (!dragging) return;
    const move = (e: PointerEvent) => {
      const d = dragRef.current;
      if (!d || !winRef.current) return;
      const w = winRef.current.offsetWidth;
      const h = winRef.current.offsetHeight;
      const x = Math.min(Math.max(d.ox + e.clientX - d.sx, 4), Math.max(window.innerWidth - w - 4, 4));
      const y = Math.min(Math.max(d.oy + e.clientY - d.sy, 4), Math.max(window.innerHeight - 60, 4));
      void h;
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

  // Apagado total tras el pantallazo azul: la página queda tomada por PEGASO (con caché)
  const shutdown = useCallback(() => {
    try {
      window.localStorage.setItem(FLAG, "1");
      if (!window.localStorage.getItem(DEADLINE)) {
        window.localStorage.setItem(DEADLINE, String(Date.now() + 47 * 3600 * 1000));
      }
    } catch {
      // sin caché disponible: igual se muestra esta vez
    }
    setTaken(true);
    setHackerMode(false);
    setHackTarget(null);
    setScanTarget(null);
    setBattle(null);
    setCamOn(false);
    setInjectTable(null);
    setBusy(false);
    setMin(false);
    setOpen(false);
    setPos(null);
  }, []);

  // Desbloqueo tras pagar (mentira): limpia caché y devuelve el sitio
  const unlock = useCallback(() => {
    try {
      window.localStorage.removeItem(FLAG);
      window.localStorage.removeItem(DEADLINE);
    } catch {
      // nada que limpiar
    }
    setTaken(false);
  }, []);

  return (
    <HeroUIProvider>
      {taken ? (
        <Takeover onUnlock={unlock} />
      ) : (
        <>
      {!open && (
        <Button
          isIconOnly
          color="primary"
          variant="shadow"
          size="lg"
          radius="full"
          aria-label="Abrir terminal"
          title="Abrir terminal — boot simulado + comandos"
          onPress={() => {
            sfx.click();
            setMin(false);
            setOpen(true);
          }}
          className="fixed bottom-6 right-6 z-[90] animate-pulse text-xl"
        >
          <span aria-hidden="true">&gt;_</span>
        </Button>
      )}

      {open && (
        <div
          ref={winRef}
          data-term-win
          className="fixed z-[100] w-[min(92vw,560px)]"
          style={pos ? { left: pos.x, top: pos.y } : { right: 16, bottom: 88 }}
        >
          <Card
            className={`bg-neutral-950/95 shadow-2xl backdrop-blur ${hackerMode ? "border-2 border-emerald-500" : "border border-neutral-700"}`}
            shadow="lg"
          >
            <CardHeader
              className="flex cursor-move select-none items-center gap-2 border-b border-neutral-800 bg-neutral-900 px-4 py-2"
              onPointerDown={startDrag}
            >
              <span className="h-3 w-3 rounded-full bg-rose-500" aria-hidden="true" />
              <span className="h-3 w-3 rounded-full bg-amber-400" aria-hidden="true" />
              <span className="h-3 w-3 rounded-full bg-emerald-400" aria-hidden="true" />
              <span className="ml-2 font-mono text-xs text-neutral-400">
                {user}@cafeycodigo:~
              </span>
              <span className="ml-auto flex gap-1" onPointerDown={(e) => e.stopPropagation()}>
                <Button
                  isIconOnly
                  size="sm"
                  variant="light"
                  aria-label={min ? "Maximizar" : "Minimizar"}
                  onPress={() => setMin((m) => !m)}
                  className="text-neutral-400"
                >
                  {min ? "▢" : "–"}
                </Button>
                <Button
                  isIconOnly
                  size="sm"
                  variant="light"
                  aria-label="Cerrar terminal"
                  onPress={() => {
                    setHackerMode(false);
                    setHackTarget(null);
                    setScanTarget(null);
    setBattle(null);
    setCamOn(false);
                    setCamOn(false);
                    setInjectTable(null);
                    setOpen(false);
                    setPos(null);
                  }}
                  className="text-neutral-400"
                >
                  ✕
                </Button>
              </span>
            </CardHeader>

            {!min && (
              <CardBody className="p-0">
                <div
                  ref={bodyRef}
                  onClick={focusInput}
                  className="h-[min(46vh,380px)] cursor-text overflow-y-auto p-4 font-mono text-[13px] leading-relaxed"
                >
                  {lines.map((l, i) => (
                    <div key={i} className={`${toneClass[l.tone]} whitespace-pre-wrap break-words`}>
                      {l.text || "\u00A0"}
                    </div>
                  ))}
                  {phase !== "boot" && (
                    <div className="flex items-center gap-2 text-neutral-200">
                      <span className="shrink-0 text-emerald-300">{promptLabel}</span>
                      <input
                        ref={inputRef}
                        autoFocus
                        value={value}
                        onChange={(e) => setValue(e.target.value)}
                        onKeyDown={onKeyDown}
                        type={phase === "login-pass" ? "password" : "text"}
                        autoComplete="off"
                        autoCapitalize="off"
                        spellCheck={false}
                        aria-label="Entrada de terminal"
                        disabled={busy}
                        className="w-full bg-transparent caret-emerald-300 outline-none disabled:opacity-50"
                      />
                    </div>
                  )}
                  {busy && (
                    <div className="font-mono text-xs text-amber-300">⏳ instalando paquete hacker… 黑客安装中</div>
                  )}
                </div>
                <div className="border-t border-neutral-800 px-4 py-1.5 font-mono text-[11px] text-neutral-500">
                  arrástrame desde la barra ☝ · escribe <span className="text-emerald-300">help</span> · <span className="text-emerald-300">TAB</span> autocompleta
                
                </div>
              </CardBody>
            )}
          </Card>
        </div>
      )}

      {hackerMode && !bsod && <HackerRain />}

      {open && hackTarget && (
        <HackEmbed
          target={hackTarget}
          onClose={() => {
            setHackTarget(null);
            push([{ text: "consola de intrusión cerrada. El modo hacker sigue activo 💀", tone: "sys" }]);
          }}
        />
      )}

      {open && scanTarget && (
        <ScanEmbed
          target={scanTarget}
          onClose={() => {
            setScanTarget(null);
            push([{ text: "escáner cerrado. El modo hacker sigue activo 💀", tone: "sys" }]);
          }}
        />
      )}

      {open && battle && (
        <BattleEmbed
          services={battle.services}
          timeLeft={battle.timeLeft}
          result={battle.result}
          onClose={() => {
            setBattle(null);
            push([{ text: "batalla abortada — la amenaza finge retirarse 🌫️", tone: "sys" }]);
          }}
        />
      )}

      {open && camOn && (
        <CamViewer
          onClose={() => {
            setCamOn(false);
            push([{ text: "📷 visor apagado desde la ventana.", tone: "sys" }]);
          }}
        />
      )}

      {open && injectTable && (
        <HackerIEmbed
          table={injectTable}
          onClose={() => {
            setInjectTable(null);
            push([{ text: "operación -i cerrada. La DB finge no haber visto nada 🗄️", tone: "sys" }]);
          }}
        />
      )}

      {bsod && <BlueScreen onDone={shutdown} />}
        </>
      )}
    </HeroUIProvider>
  );
}
