import type { TechSlug } from "@/components/ui/TechIcon";

export const navItems = [
  { href: "#about", label: "nav.about" },
  { href: "#projects", label: "nav.projects" },
  { href: "#tech", label: "nav.tech" },
  { href: "#experience", label: "nav.experience" },
  { href: "#certifications", label: "nav.certifications" },
];

export const aiCertification = {
  name: "AWS Certified AI Practitioner",
  issuer: "Amazon Web Services",
  earnedOn: "2026-09-28",
  badge: "/images/certifications/aws-ai-practitioner.png",
  credentialUrl: "https://www.credly.com/badges/89996ff2-da70-4d55-a231-f2f7daa6ead7/public_url",
};

export const cloudCertification = {
  name: "AWS Certified Cloud Practitioner",
  issuer: "Amazon Web Services",
  earnedOn: "2026-11",
  badge: "/images/certifications/aws-cloud-practitioner.png",
  credentialUrl: "https://www.credly.com/badges/9c04a621-2ae3-4d63-9a78-308babe86051/public_url",
};

export const additionalCertifications: Array<{
  name: string;
  issuer: string;
  earnedOn: string;
  credentialUrl?: string;
}> = [
  {
    name: "Associate AI Engineer for Developers",
    issuer: "DataCamp",
    earnedOn: "2026",
    credentialUrl: "https://www.datacamp.com/completed/statement-of-accomplishment/track/8185667b3fd262faf1464208864066cd9d2b5aad?utm_medium=organic_social&utm_campaign=sharewidget&utm_content=soa",
  },
];

export const professionalCourses = [
  { name: "Developing and Implementing AI Solutions", issuer: "Carnegie Mellon", completedOn: "2026-08" },
  { name: "AI Agents Fundamentals", issuer: "Hugging Face", completedOn: "2026-08" },
  { name: "Claude Code in Action", issuer: "Anthropic", completedOn: "2026-06" },
];

export const education = [
  { key: "systems", institution: "IES Córdoba", period: "2026" },
  { key: "henry", institution: "Henry", period: "2023" },
] as const;

export const cvFiles = {
  es: "/pdf/Nicolas_Von_Muhlinen_CV.pdf",
  en: "/pdf/CV_Nicolas_Von_Muhlinen_EN.pdf",
} as const;

export const profile = {
  name: "NICOLAS VON MUHLINEN",
  // Nombre de pila con capitalizacion normal: usado en el hero ("Hola, soy Nicolás"),
  // separado de `name` (mayusculas, footer/alt) para no parsear/normalizar ahi.
  heroFirstName: "Nicolás",
  roleFirst: "Forward Deployed Engineer",
  roleSecond: "AI Engineer",
  location: "Córdoba, Argentina",
  intro:
    "Forward Deployed Engineer y AI Engineer con casi 5 años de experiencia. En Senzary relevo necesidades de clientes empresariales, diseño soluciones IoT e IA y coordino entregas. Construí un MCP usado en producción y agentes con Claude para dashboards.",
  about:
    "Desde Córdoba conecto necesidades de clientes con productos e IA aplicada. Soy Forward Deployed Engineer en Senzary desde julio de 2026 y evalúo agentes de código en AnyoneAI part-time. En Polytics desarrollé una app de fiscalización para más de 20.000 personas; en Hermes construí el backend y la integración de agentes de una demo de equipo que obtuvo el segundo puesto en un hackathon.",
  email: "nicovon24@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com/nicovon24" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/nicolas-von-muhlinen" },
    { label: "CV", href: cvFiles.es },
  ],
};

export const services = [
  "Full-stack: frontend y backend",
  "Aplicaciones con LLMs, agentes y MCP",
  "Integraciones con datos y controles de acceso",
  "Fan de Star Wars y del deporte",
];

export const techGroups: Array<{
  title: string;
  items: ReadonlyArray<{ name: string; icon: TechSlug; primary?: boolean }>;
}> = [
  {
    title: "tech.groups.frontend",
    items: [
      { name: "Next.js", icon: "next" },
      { name: "React", icon: "react", primary: true },
      { name: "Angular", icon: "angular", primary: true },
      { name: "Vite.js", icon: "vite" },
      { name: "TypeScript", icon: "ts", primary: true },
      { name: "JavaScript", icon: "js" },
      { name: "Redux", icon: "redux" },
      { name: "Zustand", icon: "zustand" },
      { name: "HTML5", icon: "html" },
      { name: "CSS", icon: "css" },
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "Three.js", icon: "threejs" },
      { name: "Figma", icon: "figma" },
      { name: "Vercel", icon: "vercel" },
    ],
  },
  {
    title: "tech.groups.backend",
    items: [
      { name: "Java", icon: "java" },
      { name: "Spring Boot", icon: "springboot" },
      { name: "Node.js", icon: "node", primary: true },
      { name: "FastAPI", icon: "fastapi", primary: true },
      { name: "NestJS", icon: "nestjs" },
      { name: "Express.js", icon: "express" },
      { name: "JWT", icon: "jwt" },
      { name: "Passport.js", icon: "passport" },
      { name: "SQL", icon: "sql" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MongoDB", icon: "mongo" },
      { name: "Sequelize", icon: "sequelize" },
      { name: "Postman", icon: "postman" },
      { name: "Stripe", icon: "stripe" },
      { name: "Mercado Pago", icon: "mercadopago" },
      { name: "Docker", icon: "docker" },
      { name: "AWS", icon: "aws", primary: true },
      { name: "Git", icon: "git" },
      { name: "Linux", icon: "linux" },
    ],
  },
  {
    title: "tech.groups.testing",
    items: [
      { name: "Vitest", icon: "vitest" },
      { name: "Jest", icon: "jest" },
      { name: "Supertest", icon: "supertest" },
      { name: "Playwright", icon: "playwright" },
    ],
  },
  {
    title: "tech.groups.ia",
    items: [
      { name: "Claude Code", icon: "claude" },
      { name: "ChatGPT", icon: "openai" },
      { name: "Gemini", icon: "gemini" },
      { name: "Agentes GSD", icon: "gsd" },
    ],
  },
];

/** Tipo de vinculo, se muestra como etiqueta en la timeline. */
export type ExperienceKind = "professional" | "freelance" | "academic";

/** Productos y soluciones dentro de una experiencia (acordeon). */
export const senzaryProducts = [
  "iotlogiq",
  "airportiq",
  "workeriq",
  "iac",
  "industry",
  "trashcans",
  "ai",
] as const;

/** Freelance: politica primero, que es el foco principal. */
export const freelanceProducts = ["political", "delivery"] as const;

export const experiences: Array<{
  key: string;
  company: string;
  icon: string;
  iconBg?: string;
  kind: ExperienceKind;
  /** En curso: muestra el punto pulsante en la timeline. */
  current?: boolean;
  /** Entrada secundaria: resumen de 1-2 lineas en vez de bullets. */
  compact?: boolean;
  /** Claves de i18n en experience.products, renderizadas como acordeon. */
  products?: readonly string[];
}> = [
  {
    key: "anyoneai",
    company: "AnyoneAI",
    icon: "/images/company/anyoneai.png",
    kind: "professional",
    current: true,
  },
  {
    key: "senzary",
    company: "Senzary",
    icon: "/images/projects/senzary/logo/1.png",
    kind: "professional",
    current: true,
    products: senzaryProducts,
  },
  {
    key: "early2023",
    // Soy Henry ya va en el titulo: repetirlo aca era redundante.
    company: "Henry",
    icon: "/images/company/henry.png",
    iconBg: "#ffff00",
    kind: "academic",
    compact: true,
  },
];

/** Filtros de la seccion Proyectos. El orden define el orden de las tabs. */
export const projectCategories = [
  "work",
  "personal",
  "freelance",
  "iot",
  "ai",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export const projectDisplayOrder = {
  featured: ["iotlogiq", "hermes", "appfiscalizacion"],
  main: ["iotarg", "trashcans", "workeriq", "mirador", "fintrack", "truben"],
  other: ["prodeazo", "awsprep", "aiengineering"],
} as const;

/** Origen del proyecto: se muestra como ultima etiqueta junto al role. */
export type ProjectOrg = "senzary" | "freelance" | "client" | "personal";

export type PortfolioProject = {
  key: string;
  title: string;
  technologies: string[];
  /** Un proyecto puede caer en varias: rubro + contexto a la vez. */
  categories: ProjectCategory[];
  /** Año o rango, se muestra como meta arriba del titulo. */
  year: string;
  /** Rol que cumpliste, junto al año. */
  role: string;
  /** Senzary (laboral), freelance o personal. Se muestra junto al role. */
  org: ProjectOrg;
  /** Ocupa dos columnas en la grilla de desktop. */
  featured?: boolean;
  images: string[];
  live?: string;
  live2?: string;
  code?: string;
  privateRepo?: boolean;
  inDevelopment?: boolean;
  relatedLinks?: Array<{ label: string; href: string }>;
  hidden?: boolean;
};

export const projects: PortfolioProject[] = [
  {
    key: "hermes",
    featured: true,
    code: "https://github.com/nicovon24/hermes",
    live: "https://hermes-hk.vercel.app/",
    categories: ["personal", "ai"],
    year: "2026",
    role: "Backend · AI Agents",
    org: "personal",
    title: "Hermes - Agent-to-Agent - Hackathon",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Groq",
      "LangChain",
      "Zod",
      "Viem",
      "Solana Web3.js",
      "NDJSON/SSE",
      "Vitest",
      "Docker",
    ],
    images: [
      "/images/projects/hermes/1.png",
      "/images/projects/hermes/2.png",
      "/images/projects/hermes/3.png",
      "/images/projects/hermes/4.png",
      "/images/projects/hermes/5.png",
    ],
  },

  {
    key: "trashcans",
    categories: ["iot", "work"],
    year: "2024",
    role: "IoT · Full-stack",
    org: "senzary",
    title: "TrashCans — Senzary",
    technologies: ["Angular", "Node.js", "IoT", "Dashboards"],
    images: [
      "/images/projects/senzary/vercel/trashcans/landing.png",
      "/images/projects/senzary/vercel/trashcans/map.png",
      "/images/projects/senzary/vercel/trashcans/analytics.png",
      "/images/projects/senzary/vercel/trashcans/tickets.png",
      "/images/projects/senzary/vercel/trashcans/onboarding.png",
    ],
    live: "https://trashcans.senzary.com/",
    privateRepo: true,
  },

  {
    key: "prodeazo",
    categories: ["personal"],
    year: "2026",
    role: "Full-stack",
    org: "personal",
    title: "Prodeazo (Prode Mundial 2026)",
    technologies: ["Next.js", "TypeScript", "Supabase", "Tailwind", "NextUI"],
    images: [
      "/images/projects/prodeazo/home.jpg",
      "/images/projects/prodeazo/login.png",
      "/images/projects/prodeazo/inicio.jpg",
    ],
    code: "https://github.com/ProdeazoApp/ProdeazoApp",
    live: "https://prodeazo.vercel.app",
  },

  {
    key: "queabuso",
    hidden: true,
    categories: ["work", "freelance"],
    year: "2025",
    role: "Full-stack",
    org: "freelance",
    title: "Apps políticas",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
    images: [
      "/images/projects/partido/queabuso/landing.png",
      "/images/projects/partido/queabuso/deja-denuncias.png",
      "/images/projects/partido/queabuso/denuncias.png",
      "/images/projects/partido/gabriel/sorteo.png",
      "/images/projects/partido/gabriel/home.png",
    ],
    live: "https://queabusocba.com/",
    live2: "https://gabrielbornoroni.com.ar/",
    privateRepo: true,
  },

  {
    key: "mirador",
    categories: ["personal"],
    year: "2026",
    role: "Full-stack",
    org: "personal",
    title: "Mirador Inversiones",
    technologies: ["Next.js", "React", "Dashboards", "Datos de mercado"],
    images: [
      "/images/projects/mirador/1.png",
      "/images/projects/mirador/2.png",
      "/images/projects/mirador/3.png",
    ],
    live: "https://mirador-inversiones.vercel.app/portfolio",
  },

  {
    key: "workeriq",
    categories: ["iot", "work"],
    year: "2024",
    role: "Frontend · IoT",
    org: "senzary",
    title: "WorkerIQ — ENI · Senzary",
    technologies: ["React", "Node.js", "IoT", "Tiempo real", "Mapas", "Dashboards"],
    images: [
      "/images/projects/senzary/vercel/workeriq/landing.png",
      "/images/projects/senzary/vercel/workeriq/map.png",
      "/images/projects/senzary/vercel/workeriq/map-v2.png",
    ],
    live: "https://workeriq-drill.iotlogiq.com/",
    privateRepo: true,
  },

  {
    key: "awsprep",
    categories: ["personal"],
    year: "2026",
    role: "Full-stack",
    org: "personal",
    title: "AWS Study App",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    images: [
      "/images/projects/awsprep/2.png",
      "/images/projects/awsprep/3.png",
      "/images/projects/awsprep/1.png",
      "/images/projects/awsprep/4.png",
      "/images/projects/awsprep/5.png",
    ],
    code: "https://github.com/nicovon24/aws_study",
    live: "https://aws-prep-26.vercel.app/",
  },

  {
    key: "iotarg",
    categories: ["iot", "personal", "ai"],
    year: "2026",
    role: "Full-stack · AI",
    org: "personal",
    title: "IoTArg",
    technologies: [
      "Next.js",
      "NestJS",
      "ThingsBoard",
      "Groq",
      "React.js",
      "React Query",
      "Zod",
      "Tailwind CSS",
      "WebSockets",
      "NestJS",
      "Node.js",
      "TypeScript",
      "Fastify",
      "Prisma",
      "PostgreSQL",
      "Redis",
      "Docker",
      "IOT",
      "Git",
    ],
    images: [
      "/images/projects/iotarg/2.png",
      "/images/projects/iotarg/1.png",
      "/images/projects/iotarg/3.png",
      "/images/projects/iotarg/4.png",
      "/images/projects/iotarg/5.png",
    ],
    code: "https://github.com/nicovon24/iot_app",
    live: "https://iotarg.vercel.app/",
  },

  {
    key: "fintrack",
    categories: ["personal", "ai"],
    year: "2026",
    role: "AI · Full-stack",
    org: "personal",
    title: "FinTrack",
    technologies: [
      "Java",
      "Spring Boot",
      "Spring AI",
      "Groq",
      "MCP",
      "Angular 22",
      "Maven",
      "Docker",
      "Spring Data",
      "Spring Security",
      "Swagger",
    ],
    images: [
      "/images/projects/fintrack/1.png",
      "/images/projects/fintrack/2.png",
      "/images/projects/fintrack/3.png",
      "/images/projects/fintrack/4.png",
      "/images/projects/fintrack/5.png",
    ],
    code: "https://github.com/nicovon24/fintrack/tree/frontend-and-chat",
  },

  {
    key: "scoutpanel",
    hidden: true,
    categories: ["personal"],
    year: "2025",
    role: "Full-stack",
    org: "personal",
    title: "Scout Panel",
    technologies: ["Next.js", "TypeScript", "Express", "Drizzle", "PostgreSQL", "Tailwind"],
    images: [
      "/images/projects/scoutpanel/home.png",
      "/images/projects/scoutpanel/compare.png",
      "/images/projects/scoutpanel/reports.png",
    ],
    code: "https://github.com/nicovon24/ScoutPanelLDP",
    live: "https://scout-panel-ldp.vercel.app",
  },

  {
    key: "iotlogiq",
    featured: true,
    categories: ["iot", "work"],
    year: "2023—2026",
    role: "Full-stack → FDE",
    org: "senzary",
    title: "IoTLogIQ — Senzary",
    technologies: [
      "React",
      "Node.js",
      "ThingsBoard",
      "IoT",
      "Digital twin",
      "Dashboards",
      "Data visualization",
    ],
    images: [
      "/images/projects/senzary/demo/air-quality-1.png",
      "/images/projects/senzary/demo/gpio.png",
      "/images/projects/senzary/demo/doors-1.png",
      "/images/projects/senzary/smartindustry/smart-industry-1.png",
      "/images/projects/senzary/smartindustry/overview.png",
      "/images/projects/senzary/smartindustry/digitaltwin.png",
      "/images/projects/senzary/indiana/1.png",
      "/images/projects/senzary/demo/air-quality-2.png",
      "/images/projects/senzary/demo/temperature.png",
      "/images/projects/senzary/demo/ultrasound-1.png",
      "/images/projects/senzary/demo/doors-2.png",
      "/images/projects/senzary/demo/on-off-1.png",
      "/images/projects/senzary/demo/bob.png",
      "/images/projects/senzary/airport/1.png",
      "/images/projects/senzary/airport/3.png",
      "/images/projects/senzary/airport/4.png",
      "/images/projects/senzary/airport/5.png",
      "/images/projects/senzary/airport/6.png",
      "/images/projects/senzary/airport/7.png",
    ],
    live: "https://iotlogiq.com/",
    privateRepo: true,
  },

  {
    key: "appfiscalizacion",
    featured: true,
    categories: ["work", "freelance"],
    year: "2025",
    role: "Full-stack · AI Engineering",
    org: "freelance",
    title: "Polytics · App Fiscalización",
    technologies: ["Next.js", "Framer Motion", "Redux Toolkit", "Vercel"],
    live: "https://fiscalizar.lalibertadavanzacba.com/",
    privateRepo: true,
    images: [
      "/images/projects/partido/app/dashboard1.png",
      "/images/projects/partido/app/dashboard2.png",
      "/images/projects/partido/app/dashboard3.png",
      "/images/projects/partido/app/seccionales.png",
      "/images/projects/partido/app/mesas.png",
      "/images/projects/partido/queabuso/landing.png",
      "/images/projects/partido/queabuso/deja-denuncias.png",
      "/images/projects/partido/queabuso/denuncias.png",
      "/images/projects/partido/gabriel/sorteo.png",
      "/images/projects/partido/gabriel/home.png",
    ],
    relatedLinks: [
      { label: "¡Qué Abuso! CBA", href: "https://queabusocba.com/" },
      { label: "Gabriel Bornoroni", href: "https://gabrielbornoroni.com.ar/" },
    ],
  },

  {
    key: "blackfruit",
    hidden: true,
    categories: ["work"],
    year: "2026",
    role: "Full-stack",
    org: "client",
    title: "BlackFruit",
    technologies: ["Next.js", "Better Auth", "Prisma", "PostgreSQL"],
    images: [
      "/images/projects/blackfruit/1.png",
      "/images/projects/blackfruit/2.png",
      "/images/projects/blackfruit/3.png",
      "/images/projects/blackfruit/4.png",
    ],
    code: "https://github.com/nicovon24/blackfruit",
    live: "https://blackfruit-cba.vercel.app",
  },
  {
    key: "truben",
    categories: ["work"],
    year: "2026",
    role: "FDE · End-to-end",
    org: "client",
    title: "TRUBEN Control",
    technologies: ["Next.js", "TypeScript", "Cloudflare D1", "Cloudflare R2", "Nx"],
    images: [
      "/images/projects/truben/login.png",
      "/images/projects/truben/calendar.png",
      "/images/projects/truben/tickets.png",
      "/images/projects/truben/workdays.png",
    ],
    privateRepo: true,
    inDevelopment: true,
  },
  {
    key: "aiengineering",
    categories: ["personal", "ai"],
    year: "2026",
    role: "AI Engineering",
    org: "personal",
    title: "AI Engineering Projects",
    technologies: ["Next.js", "TypeScript", "RAG", "LLMs"],
    images: [
      "/images/projects/ai-engineering/document-intelligence.png",
      "/images/projects/ai-engineering/debate-proposal-review.png",
      "/images/projects/ai-engineering/repository-investigation-agent.png",
      "/images/projects/ai-engineering/research-orchestrator.png",
    ],
    code: "https://github.com/nicovon24/ai-engineering-projects-ideas",
    inDevelopment: true,
  },
  {
    key: "cloudlab",
    hidden: true,
    categories: ["personal"],
    year: "2023",
    role: "Frontend",
    org: "personal",
    title: "Cloudlab - No Country",
    technologies: ["Next.js", "TypeScript", "Tailwind"],
    images: ["/images/projects/cloudlab/1.png", "/images/projects/cloudlab/2.png", "/images/projects/cloudlab/3.png"],
    code: "https://github.com/No-Country/s9-16-m-node-react",
    live: "https://cloudlab-s9-16.vercel.app/",
  },

  {
    key: "airportiq",
    hidden: true,
    categories: ["iot", "work"],
    year: "2024—2025",
    role: "Full-stack",
    org: "senzary",
    title: "AirportIQ — Jacksonville Airport · Senzary",
    technologies: [
      "Angular",
      "Node.js",
      "IoT",
      "Dashboards",
    ],
    images: [
      "/images/projects/senzary/airport/1.png",
      "/images/projects/senzary/airport/3.png",
      "/images/projects/senzary/airport/4.png",
      "/images/projects/senzary/airport/5.png",
      "/images/projects/senzary/airport/6.png",
      "/images/projects/senzary/airport/7.png",
    ],
    privateRepo: true,
  },

  {
    key: "tictactoe",
    hidden: true,
    categories: ["personal"],
    year: "2026",
    role: "Frontend",
    org: "personal",
    title: "Tic Tac Toe",
    technologies: ["JavaScript", "HTML5", "CSS"],
    images: [
      "/images/projects/tictactoe/1.png",
      "/images/projects/tictactoe/2.png",
      "/images/projects/tictactoe/3.png",
      "/images/projects/tictactoe/4.png",
      "/images/projects/tictactoe/5.png",
    ],
    code: "https://github.com/nicovon24/tictac-toe",
    live: "https://tictactoe-arg.vercel.app/",
  },
];
