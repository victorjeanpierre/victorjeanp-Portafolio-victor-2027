export interface SkillArea {
  title: string;
  description: string;
  tools: string[];
  practice: string;
}

export interface CareerEntry {
  organization: string;
  logo?: string;
  role: string;
  period: string;
  context: string;
  summary: string;
  details: string[];
}

export interface Recommendation {
  name: string;
  role: string;
  organization: string;
  relationship: string;
  quote: string;
  imageUrl?: string;
  linkedInUrl?: string;
  isExample: boolean;
}

export const profile = {
  name: "Victor Jean Pierre Curipaco Marquez",
  shortName: "Victor Curipaco",
  title: "QA Automation Engineer",
  experience: "Más de 4 años de experiencia en QA",
  introduction:
    "Hola, soy Ingeniero de Sistemas y QA Automation Engineer (SDET), especializado en automatización con Playwright, Karate DSL y Appium para aplicaciones web, móviles y APIs. También evalúo accesibilidad e inteligencia artificial con criterios de calidad, métricas e IA Responsable.",
  focus:
    "Experiencia en el sector financiero y bancario; actualmente en NTTDATA Europe & Latam.",
};

export const navigation = [
  { id: "perfil", label: "Perfil" },
  { id: "experiencia", label: "Experiencia" },
  { id: "especialidades", label: "Especialidades" },
  { id: "formacion", label: "Formación" },
  { id: "certificaciones", label: "Certificaciones" },
  { id: "cv", label: "Mi CV" },
  { id: "recomendaciones", label: "Recomendaciones" },
  { id: "contacto", label: "Contacto" },
] as const;

export type PortfolioView = (typeof navigation)[number]["id"];

export const career: CareerEntry[] = [
  {
    organization: "NTTDATA Europe & Latam",
    logo: "/images/brands/ntt-data.svg",
    role: "Software Quality Engineer / Analista QA Tester",
    period: "2025 – Actualidad",
    context: "Aplicaciones web y móviles · Sector financiero",
    summary:
      "Aseguramiento de calidad en aplicaciones y sistemas bancarios, con automatización E2E y evaluación de soluciones de inteligencia artificial.",
    details: [
      "Desarrollo y mantenimiento de scripts E2E con Playwright para flujos críticos.",
      "Evalúo soluciones con LLMs y modelos agénticos mediante APIs, KPIs y métricas de calidad, aplicando principios de IA Responsable.",
      "Realizo auditorías de accesibilidad (A11Y) conforme a WCAG y colaboro con desarrollo bajo metodología Scrum.",
    ],
  },
  {
    organization: "Agencia Gato S.A.C.",
    role: "Analista QA Tester (Líder de Calidad)",
    period: "2024 – Jul. 2025",
    context: "Proyectos web y móviles",
    summary:
      "Liderazgo de las actividades de calidad para asegurar entregas estables en proyectos web y móviles.",
    details: [
      "Automaticé pruebas de APIs para validar flujos de negocio e integraciones de backend con Karate y Postman.",
      "Ejecuté ciclos funcionales, de regresión y pruebas de estrés.",
      "Gestioné suites de casos de prueba y coordiné la resolución temprana de defectos con desarrollo.",
    ],
  },
  {
    organization: "Hospital Regional Rezola de Cañete",
    role: "Ingeniero de Sistemas / QA",
    period: "2023 – Ene. 2024",
    context: "Chatbot y sistemas hospitalarios",
    summary:
      "Validación de un chatbot inteligente y de una arquitectura web para su despliegue en entornos hospitalarios.",
    details: [
      "Validé un chatbot basado en LLMs y Python, orientado a optimizar la atención a usuarios.",
      "Realicé pruebas funcionales y de integración en una solución con Node.js, Next.js, React y TypeScript.",
      "Verifiqué los componentes frontend y backend antes de su despliegue.",
    ],
  },
  {
    organization: "Grupo Drago S.A.C.",
    role: "Desarrollador Full Stack & QA",
    period: "May. 2022 – Sep. 2023",
    context: "E-commerce e integración de IA",
    summary:
      "Desarrollo y validación de componentes, servicios y APIs para plataformas de comercio electrónico.",
    details: [
      "Desarrollé y validé componentes funcionales, servicios y APIs.",
      "Participé en integraciones con modelos de inteligencia artificial mediante LangChain y Python.",
      "Ejecuté pruebas funcionales para validar servicios y soluciones de atención automatizada.",
    ],
  },
];

export const skillAreas: SkillArea[] = [
  {
    title: "API & Backend",
    description:
      "Validación de contratos, reglas de negocio y comportamiento de servicios.",
    tools: ["Karate DSL", "Postman", "APIs REST", "BDD", "TDD"],
    practice:
      "Diseño de escenarios legibles y reutilizables para verificar respuestas y flujos de API.",
  },
  {
    title: "Web Frontend",
    description:
      "Automatización de recorridos de usuario y regresión en aplicaciones web.",
    tools: [
      "Playwright",
      "Selenium",
      "Cucumber",
      "Page Object Model",
      "React",
      "WCAG",
    ],
    practice:
      "Separación de escenarios y lógica de interacción para mantener suites claras y extensibles.",
  },
  {
    title: "Mobile",
    description:
      "Pruebas de aplicaciones móviles sobre dispositivos y entornos reales.",
    tools: ["Appium", "Xcode", "Dispositivos físicos", "Device farms"],
    practice:
      "Verificación de flujos móviles, comportamiento entre dispositivos y condiciones de ejecución.",
  },
  {
    title: "Calidad especializada & gestión",
    description:
      "Cobertura más allá de la funcionalidad y trazabilidad del proceso de pruebas.",
    tools: [
      "Accesibilidad web y mobile",
      "JMeter",
      "Criterios OWASP",
      "Jira & Xray",
      "Three Amigos",
    ],
    practice:
      "Gestión de planes, ejecuciones y defectos; colaboración para aclarar criterios y riesgos.",
  },
  {
    title: "Lenguajes y automatización",
    description:
      "Programación, bases de datos y flujos con IA aplicados a automatización y validación.",
    tools: [
      "TypeScript",
      "JavaScript",
      "Node.js",
      "Java",
      "Python",
      "MySQL",
      "PostgreSQL",
      "Oracle",
      "SQL Server",
      "Git & GitHub",
      "IA Responsable",
      "LLMs",
      "Modelos agénticos",
      "Evaluación de modelos",
      "Prompt Engineering",
      "KPIs y métricas",
    ],
    practice:
      "Experiencia construyendo y probando soluciones full stack y un chatbot con Python; integro APIs de IA y evalúo modelos con métricas y criterios de uso responsable.",
  },
];

export const qualityApproaches = [
  {
    number: "01",
    title: "Riesgo antes que volumen",
    description:
      "Priorizar escenarios según impacto, exposición y reglas críticas del negocio antes de ampliar cobertura.",
  },
  {
    number: "02",
    title: "Automatización mantenible",
    description:
      "Elegir el nivel de prueba apropiado y estructurar los escenarios para facilitar lectura, diagnóstico y evolución.",
  },
  {
    number: "03",
    title: "Calidad compartida",
    description:
      "Alinear expectativas con desarrollo y producto mediante BDD, TDD y conversaciones Three Amigos.",
  },
];

export const education = [
  {
    title: "Bachiller en Ingeniería de Sistemas",
    institution: "Universidad Nacional de Cañete (UNDC)",
    detail: "2021–2025",
  },
  {
    title: "Inglés básico",
    institution: "Centro de Idiomas UNDC",
    detail: "2024",
  },
  {
    title: "Administración Bancaria",
    institution: "Instituto IDAT",
    detail: "2015–2017",
  },
];

export const certifications = [
  "Certificaciones de OpenAI: 3 insignias equivalentes a 10 cursos en IA",
  "Uso Responsable de Inteligencia Artificial y Herramientas Agénticas",
  "Automatización de Pruebas de APIs con Karate Framework",
  "Especialización en Desarrollo Back End con Java e Inteligencia Artificial (Oracle Next Education & Alura Latam)",
  "Testing y Aseguramiento de Calidad de Software (QA)",
  "Fundamentos de Metodologías Ágiles (Scrum)",
  "Git y GitHub",
];

export const recommendations: Recommendation[] = [
  {
    name: "María Torres",
    role: "Líder de QA",
    organization: "Agencia Gato",
    relationship: "Ejemplo: supervisora directa",
    quote:
      "Ejemplo de recomendación: Victor destacó por anticipar riesgos, comunicar hallazgos con claridad y mantener suites de automatización fáciles de entender para el equipo.",
    isExample: true,
  },
  {
    name: "Carlos Mendoza",
    role: "Tech Lead",
    organization: "NTTDATA",
    relationship: "Ejemplo: compañero de proyecto",
    quote:
      "Ejemplo de recomendación: aportó criterio técnico y una colaboración constante en la validación de flujos críticos, accesibilidad y automatización web.",
    isExample: true,
  },
];

export const contact = {
  email: import.meta.env.VITE_CONTACT_EMAIL?.trim() || "jeanpierrecuripaco@gmail.com",
  phone: import.meta.env.VITE_CONTACT_PHONE?.trim() || "+51 993 754 272",
  linkedInUrl:
    import.meta.env.VITE_LINKEDIN_URL?.trim() ||
    "https://www.linkedin.com/in/jean-pierre-curipaco",
};
