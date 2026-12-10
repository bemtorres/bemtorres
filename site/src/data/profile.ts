export type ChipColor = "primary" | "secondary" | "success" | "warning" | "default";

export interface NavLink {
  label: string;
  href: string;
}

export interface Job {
  initials: string;
  avatarClass: string;
  org: string;
  role: string;
  title: string;
  description: string;
  tags: string[];
}

export interface Project {
  emoji: string;
  name: string;
  meta: string;
  gradient: string;
  description: string;
  features: string[];
  url: string;
  linkLabel: string;
}

export interface SkillGroup {
  icon: string;
  title: string;
  description: string;
  color: ChipColor;
  skills: string[];
}

export interface Social {
  icon: string;
  iconClass: string;
  name: string;
  detail: string;
  url: string;
}

export const navLinks: NavLink[] = [
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Docencia", href: "#experiencia" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Habilidades", href: "#habilidades" },
];

export const jobs: Job[] = [
  {
    initials: "ST",
    avatarClass: "bg-orange-700 text-white",
    org: "Santo Tomás · Docente en Informática",
    role: "Formación técnica con foco en empleabilidad",
    title: "Lógica, programación y bases de datos",
    description:
      "Asignaturas del área informática con metodología práctica, evaluación por proyectos y acompañamiento cercano al estudiante.",
    tags: ["Lógica", "Programación", "Bases de datos"],
  },
  {
    initials: "D",
    avatarClass: "bg-blue-800 text-white",
    org: "Duoc UC · Docente en Informática",
    role: "Desarrollo web, calidad e ingeniería",
    title: "Formación por competencias estilo industria",
    description:
      "Prototipado ágil, control de versiones, arquitectura (4+1, C4) y trabajo en equipo con estándares profesionales.",
    tags: ["Web", "Git", "Scrum", "Arquitectura"],
  },
  {
    initials: "IN",
    avatarClass: "bg-cyan-700 text-white",
    org: "INACAP · Red de colaboración docente",
    role: "Comunidad y mejora continua",
    title: "Vínculo activo con equipos docentes",
    description:
      "Colaboración con colegas: soñar con cambiar el mundo entre plumones, computadores y el café de la sala de profes.",
    tags: ["Comunidad", "Mentoría"],
  },
];

export const projects: Project[] = [
  {
    emoji: "☕",
    name: "Café y Código",
    meta: "cafeycodigo.org · creador · 100% gratis",
    gradient: "from-amber-800 to-orange-600",
    description:
      "Plataforma abierta para aprender programación en español: rutas claras, explicaciones cortas y ejercicios integrados. Lógica, Python, JavaScript, web, bases de datos, Git, Linux y más.",
    features: [
      "Más de 28 cursos y rutas",
      "Filosofía: lógica y criterio para dirigir la IA",
      "Desafíos y zona gamer de práctica",
    ],
    url: "https://cafeycodigo.org",
    linkLabel: "Visitar cafeycodigo.org",
  },
  {
    emoji: "💜",
    name: "SARA 3A",
    meta: "sara3a.cl · cofundador y desarrollador",
    gradient: "from-cyan-700 to-blue-700",
    description:
      "Sistema de Acompañamiento y Registro de Adecuaciones Curriculares: conecta lo que pasa en el aula con el equipo de inclusión. Ficha Viva del estudiante, Muro de Clases y alertas SOS con trazabilidad.",
    features: [
      "Acompañar → Analizar → Actuar",
      "Ficha Viva con continuidad entre semestres",
      "Reportería para gestión institucional",
    ],
    url: "https://sara3a.cl",
    linkLabel: "Visitar sara3a.cl",
  },
  {
    emoji: "🪙",
    name: "PuntoEvento",
    meta: "puntoevento.cl · cofundador y desarrollador",
    gradient: "from-violet-700 to-orange-600",
    description:
      "Plataforma de fidelización y eventos corporativos: billetera de puntos virtual 100% personalizable (marca blanca) + ticketing con QR, acreditación en puerta y misiones que otorgan puntos.",
    features: [
      "Puntos + Eventos en un ecosistema",
      "Tickets QR y app de acreditación",
      "SSO, API y métricas B2B",
    ],
    url: "https://puntoevento.cl",
    linkLabel: "Visitar puntoevento.cl",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    icon: "💻",
    title: "Programación",
    description: "Lenguajes y desarrollo web de punta a punta: del pseudocódigo a producción.",
    color: "primary",
    skills: ["Python", "JavaScript", "Java", "C++", "PHP", "HTML/CSS", "Kotlin", "C#", "Ruby"],
  },
  {
    icon: "🤖",
    title: "IA aplicada",
    description:
      "Usar la IA con criterio: prompts que se validan, código que se entiende y productos bien construidos.",
    color: "secondary",
    skills: ["Prompt engineering", "Chatbots", "OpenAI API", "Automatización"],
  },
  {
    icon: "🏫",
    title: "EdTech e ingeniería",
    description:
      "Diseño de rutas de aprendizaje, plataformas educativas y buenas prácticas de software.",
    color: "success",
    skills: ["Diseño instruccional", "SQL / NoSQL", "Git", "Linux / Terminal", "Scrum", "C4 / 4+1", "Unity"],
  },
];

export const socials: Social[] = [
  {
    icon: "in",
    iconClass: "bg-[#0A66C2]",
    name: "LinkedIn",
    detail: "linkedin.com/in/benjamin-mora-torres",
    url: "https://www.linkedin.com/in/benjamin-mora-torres/",
  },
  {
    icon: "⌨",
    iconClass: "bg-neutral-800",
    name: "GitHub",
    detail: "github.com/bemtorres",
    url: "https://github.com/bemtorres",
  },
  {
    icon: "☕",
    iconClass: "bg-orange-700",
    name: "Café y Código",
    detail: "cafeycodigo.org",
    url: "https://cafeycodigo.org",
  },
  {
    icon: "💜",
    iconClass: "bg-cyan-700",
    name: "SARA 3A",
    detail: "sara3a.cl",
    url: "https://sara3a.cl",
  },
  {
    icon: "🪙",
    iconClass: "bg-violet-700",
    name: "PuntoEvento",
    detail: "puntoevento.cl",
    url: "https://puntoevento.cl",
  },
];
