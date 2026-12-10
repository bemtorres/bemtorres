# ☕💀 Terminal Hacker de bemtorres

Consola flotante, arrastrable y 100% simulada que vive en este sitio (Astro + React + HeroUI).
Boot estilo Linux, login falso, comandos para jugar, modo hacker con lluvia matrix,
sala de operaciones con ventanas independientes, batallas con timer, pantallazo azul
y hasta toma de la página por la organización PEGASO. Nada es real — todo es juego.

## Probarla

```bash
cd site
npm install
npm run dev   # http://localhost:4321 → botón >_ abajo a la derecha
```

Flujo sugerido: `help` → `apt install hacker` → `hacker start` → `hacker -ip 10.0.0.7`
→ `hacker -url cafeycodigo.org` → `hacker -cam start` → `hacker -i usuarios`
→ `hacker extract` (repite hasta fallar 🎲) → `kill -9 XXXX` → pierde a propósito
para ver el pantallazo azul y la toma de PEGASO (contraseña: pista en la propia página).

## Comandos actuales

| Comando | Qué hace |
|---|---|
| `help` | Lista todos los comandos |
| `whoami`, `about`, `skills`, `projects` | Perfil de Benjamín en la terminal |
| `ls`, `cat`, `echo`, `date`, `coffee`, `clear`, `exit` | Unix de mentira + café ASCII |
| `cd`, `pwd`, TAB | Navegación simulada + autocompletado estilo bash (comandos, subcomandos, archivos, códigos hostiles) |
| `sudo …`, `rm …` | Siempre denegados, con humor |
| `apt install hacker` / `pacman -S hacker` | Instalación falsa con CJK y barras de progreso |
| `hacker start` / `hacker stop` / `hacker status` | Modo hacker + lluvia matrix fullscreen |
| `hacker -ip <ip>` | Sala de operaciones: VPN, mapa radar, DB y payload (ventanas únicas + dock) |
| `hacker -url <web>` | Escáner visual: iframe embebido + barrido + log + descarga simulada |
| `hacker -cam start` / `stop` | Visor de cámara real con estética de vigilancia |
| `hacker -i [tabla]` | Inyección SQL + scan facial con match vinculado a la DB |
| `hacker extract` | Extracción con final aleatorio 50/50: botín o ¡batalla! |
| `kill -9 <código>` | Mata servicios hostiles (verdes = fuego amigo, -3s) |
| `mute` / `sonido on\|off` | Silencia o activa el chiptune 8-bit 🔊 (persistente) |

Perder la batalla → pantallazo azul → **toma de PEGASO**: countdown de 47h,
wallet BTC inventada y contraseña para liberar (persiste en caché hasta desbloquear).

## Arquitectura

```
site/src/components/
├── TerminalWidget.tsx  # boot, login, shell, historial, comandos hacker
├── FloatWin.tsx        # ventana flotante arrastrable (smart: esquiva la terminal)
├── HackerRain.tsx?     # (dentro de TerminalWidget) lluvia matrix en canvas
├── HackEmbed.tsx       # sala: VPN + mapa radar + DB + payload + dock
├── ScanEmbed.tsx       # escáner web con iframe
├── CamViewer.tsx       # getUserMedia + overlays
├── HackerI.tsx         # extracción SQL + scan facial (57 rostros IA en public/assets/uid_photos)
├── BattleEmbed.tsx     # batalla 30s + timer + servicios
├── BlueScreen.tsx      # pantallazo azul de la derrota
├── Takeover.tsx        # página tomada por PEGASO (caché + countdown + wallet + password)
└── sound.ts            # motor 8-bit WebAudio sin assets (teclas, boot, victoria, derrota, BSOD…)
```

Reglas de la casa: todo estado visual vive en React, los timers se limpian al cerrar,
`hacker stop`/`exit` apagan todos los modos, y ningún byte real es dañado jamás.

---

## 🚀 Roadmap: futuras propuestas

Leyenda: 🟢 fácil · 🟡 media · 🔴 ambiciosa · 🤝 ideal para contribuciones de la comunidad

### 🎮 Juegos dentro de la terminal
- [ ] `hackertime` — modo campaña: misiones encadenadas (extraer → batalla → escanear → liberar) con puntaje, rangos (Script Kiddie → Root Legend) y guardado local 🟡
- [ ] `duelo` — batalla por turnos contra la IA (adivina el puerto, piedra-papel-exploit) o 2 jugadores en la misma pantalla 🟡 🤝
- [ ] `quiz linux|python|git` — trivia con timer, vidas y rachas usando preguntas de cafeycodigo.org 🟢 🤝
- [ ] `jugar snake|tetris` — clásicos en ASCII renderizados en la terminal 🟡
- [ ] `ctf` — mini Capture The Flag: banderas `flag{...}` escondidas en comandos y páginas del sitio, con scoreboard local 🔴 🤝

### ✨ Modos y efectos
- [ ] `theme hacker|matrix|cafe|claro` — temas persistentes de la terminal 🟢 🤝
- [ ] `matrix --rapido --rojo` — lluvia configurable (velocidad, set de caracteres, color) 🟢
- [ ] `lofi` — beats + animación de café humeante mientras "programas" 🟡
- [ ] `cafebot` — mascota ASCII que reacciona a tus comandos, celebra victorias y da tips de cursos 🟡 🤝
- [x] Sonido 8-bit (teclas, boot, login, instalación, victoria, derrota, BSOD, desbloqueo) con `mute`/`sonido` persistente 🔊

### 🛠️ Utilidades que sí hacen cosas
- [ ] `cursos <tema>` — busca cursos reales de cafeycodigo.org y los abre 🟡
- [ ] `cv --pdf` — genera tu CV descargable desde los datos del perfil 🟡 🤝
- [ ] `contacto <mensaje>` — envía un mensaje real a Benjamín 🟡
- [ ] Filesystem virtual persistente: `pwd`, `cd`, `mkdir`, `echo hola > nota.txt` guardado en caché 🟡
- [ ] `lang es|en` — terminal bilingüe (y que la comunidad traduzca más) 🟢 🤝

### 🤝 Comunidad y contenido
- [ ] **Comandos contribuibles**: carpeta `plugins/` + guía para que cualquiera agregue un comando con un PR 🟢
- [ ] `compartir` — exporta tu sesión (victorias, banderas) como texto/imagen para redes 🟡
- [ ] `changelog` + easter eggs mensuales dentro de la terminal 🟢
- [ ] `idea` — propón el próximo comando y vota los de otros (top visible en el sitio) 🟡
- [ ] Modo streamer: `presentar` — agranda la terminal y narra los comandos para charlas en vivo 🟢

## Cómo contribuir

1. Elige una casilla del roadmap (o inventa la tuya).
2. Crea tu comando/ventana como componente aislado (mira `FloatWin.tsx` + `BattleEmbed.tsx` de ejemplo).
3. Regístralo en `TerminalWidget.tsx` y en la tabla de `help`.
4. PR con GIF o pasos para probarlo. Los comandos con humor sano y sin dañar nada real tienen prioridad ☕.

> Todo lo que ves aquí es simulación con fines lúdicos y educativos.
> Si algo te hizo reír o aprender, la terminal cumplió su misión.
