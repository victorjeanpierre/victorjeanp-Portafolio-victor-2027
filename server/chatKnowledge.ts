export const chatFallback =
  "No encuentro esa información verificada en el portafolio. Puedo responder sobre su perfil, experiencia, herramientas, formación y contacto.";

export const portfolioFacts = [
  "Nombre: Victor Jean Pierre Curipaco Marquez, también conocido como Victor Curipaco.",
  "Rol: QA Automation Engineer y SDET con más de cuatro años de experiencia en aseguramiento de calidad.",
  "Su enfoque profesional combina automatización de pruebas, análisis de riesgo, accesibilidad e inteligencia artificial responsable.",
  "Actualmente trabaja como Software Quality Engineer / Analista QA Tester en NTTDATA Europe & Latam, desde 2025.",
  "En NTTDATA trabaja con aplicaciones web y móviles del sector financiero y bancario.",
  "En NTTDATA desarrolla y mantiene pruebas E2E con Playwright para flujos críticos.",
  "En NTTDATA evalúa soluciones con LLMs y modelos agénticos mediante APIs, KPIs y métricas de calidad, aplicando principios de IA Responsable.",
  "En NTTDATA realiza auditorías de accesibilidad (A11Y) conforme a WCAG y colabora con desarrollo bajo Scrum.",
  "En Agencia Gato S.A.C. fue Analista QA Tester y Líder de Calidad entre 2024 y julio de 2025.",
  "En Agencia Gato lideró actividades de calidad para proyectos web y móviles.",
  "En Agencia Gato automatizó pruebas de APIs con Karate DSL y Postman para validar flujos de negocio e integraciones de backend.",
  "En Agencia Gato ejecutó ciclos funcionales, de regresión y pruebas de estrés.",
  "En Agencia Gato gestionó suites de casos de prueba y coordinó la resolución temprana de defectos con desarrollo.",
  "En el Hospital Regional Rezola de Cañete trabajó como Ingeniero de Sistemas / QA entre 2023 y enero de 2024.",
  "En el Hospital Rezola validó un chatbot inteligente y una arquitectura web para entornos hospitalarios.",
  "En el Hospital Rezola validó un chatbot basado en LLMs y Python, orientado a optimizar la atención a usuarios.",
  "En el Hospital Rezola probó funcionalidad e integración en una solución con Node.js, Next.js, React y TypeScript.",
  "En el Hospital Rezola verificó componentes frontend y backend antes del despliegue.",
  "En Grupo Drago S.A.C. trabajó como Desarrollador Full Stack & QA entre mayo de 2022 y septiembre de 2023.",
  "En Grupo Drago desarrolló y validó componentes, servicios y APIs para plataformas de comercio electrónico.",
  "En Grupo Drago participó en integraciones con modelos de inteligencia artificial mediante LangChain y Python.",
  "En Grupo Drago ejecutó pruebas funcionales para validar servicios y soluciones de atención automatizada.",
  "API y backend: Karate DSL, Postman, APIs REST, BDD y TDD; diseña escenarios legibles y reutilizables para validar respuestas y flujos de API.",
  "Web frontend: Playwright, Selenium, Cucumber, Page Object Model, React y WCAG; estructura escenarios y lógica de interacción para mantener suites claras.",
  "Mobile: Appium, XCUITest, Xcode, dispositivos físicos y device farms para verificar flujos y comportamiento entre dispositivos.",
  "Calidad especializada: accesibilidad web y móvil, pruebas de rendimiento con JMeter y evaluación de seguridad según criterios OWASP.",
  "Gestión de calidad: planes, ejecuciones, defectos, Jira, Xray y sesiones Three Amigos para aclarar criterios y riesgos.",
  "Lenguajes y herramientas: TypeScript, JavaScript, Node.js, Java, Python, Git y GitHub.",
  "Bases de datos: MySQL, PostgreSQL, Oracle y SQL Server.",
  "Inteligencia artificial: LLMs, modelos agénticos, integración de APIs, evaluación de modelos, Prompt Engineering, KPIs, métricas e IA Responsable.",
  "Ha construido y probado soluciones full stack y un chatbot con Python; integra APIs de IA y evalúa modelos con métricas y criterios de uso responsable.",
  "Su enfoque de QA prioriza escenarios según impacto, exposición y reglas críticas del negocio antes de ampliar cobertura.",
  "Busca que la automatización sea mantenible, legible y fácil de diagnosticar, eligiendo el nivel de prueba apropiado.",
  "Promueve la calidad compartida con desarrollo y producto mediante BDD, TDD y conversaciones Three Amigos.",
  "Formación: Bachiller en Ingeniería de Sistemas por la Universidad Nacional de Cañete (UNDC), entre 2021 y 2025.",
  "Formación adicional: Inglés básico en el Centro de Idiomas UNDC, en 2024.",
  "Formación adicional: estudios de Administración Bancaria en el Instituto IDAT, entre 2015 y 2017.",
  "Certificaciones de OpenAI: tres insignias equivalentes a diez cursos en IA.",
  "Cuenta con formación en Uso Responsable de Inteligencia Artificial y Herramientas Agénticas.",
  "Cuenta con formación en Automatización de Pruebas de APIs con Karate Framework.",
  "Cuenta con especialización en Desarrollo Back End con Java e Inteligencia Artificial de Oracle Next Education y Alura Latam.",
  "Cuenta con formación en Testing y Aseguramiento de Calidad de Software (QA), metodologías ágiles Scrum, Git y GitHub.",
  "Contacto público: jeanpierrecuripaco@gmail.com.",
  "Teléfono y WhatsApp: +51 993 754 272.",
  "LinkedIn: linkedin.com/in/jean-pierre-curipaco.",
];

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const predefinedAnswers = new Map<string, string>([
  [
    "porque contrataria a victor",
    "Victor puede aportar más de cuatro años de experiencia en QA, automatización para API, web y móvil, y experiencia actual en el sector financiero. Su enfoque prioriza el riesgo del negocio, pruebas mantenibles, accesibilidad y colaboración con desarrollo y producto.",
  ],
  [
    "por que contrataria a victor",
    "Victor puede aportar más de cuatro años de experiencia en QA, automatización para API, web y móvil, y experiencia actual en el sector financiero. Su enfoque prioriza el riesgo del negocio, pruebas mantenibles, accesibilidad y colaboración con desarrollo y producto.",
  ],
  [
    "convenceme de contratar a victor",
    "Victor puede aportar más de cuatro años de experiencia en QA, automatización para API, web y móvil, y experiencia actual en el sector financiero. Su enfoque prioriza el riesgo del negocio, pruebas mantenibles, accesibilidad y colaboración con desarrollo y producto.",
  ],
  [
    "que responsabilidades tiene actualmente en nttdata",
    "En NTTDATA trabaja con aplicaciones web y móviles del sector financiero, mantiene pruebas E2E con Playwright, evalúa soluciones con LLMs y modelos agénticos, y realiza auditorías de accesibilidad conforme a WCAG.",
  ],
  [
    "que experiencia tiene en el sector financiero y bancario",
    "Actualmente trabaja en NTTDATA con aplicaciones web y móviles del sector financiero y bancario, donde desarrolla y mantiene pruebas E2E con Playwright y realiza auditorías de accesibilidad.",
  ],
  [
    "como automatiza pruebas de api web y movil",
    "Para API utiliza Karate DSL y Postman; para web, Playwright, Selenium, Cucumber y Page Object Model; y para móvil, Appium y XCUITest con dispositivos físicos y device farms.",
  ],
  [
    "como aborda accesibilidad rendimiento con jmeter y owasp",
    "Realiza auditorías de accesibilidad web y móvil conforme a WCAG, pruebas de rendimiento con JMeter y evaluación de seguridad según criterios OWASP.",
  ],
  [
    "como gestiona planes ejecuciones defectos y sesiones three amigos",
    "Gestiona planes, ejecuciones y defectos con Jira y Xray, y promueve sesiones Three Amigos para aclarar criterios y riesgos con los equipos.",
  ],
  [
    "que experiencia tuvo antes de nttdata",
    "Antes de NTTDATA trabajó en Agencia Gato como Analista QA Tester y Líder de Calidad (2024–julio de 2025), en el Hospital Regional Rezola como Ingeniero de Sistemas / QA (2023–enero de 2024), y en Grupo Drago como Desarrollador Full Stack & QA (mayo de 2022–septiembre de 2023).",
  ],
  [
    "que experiencia tiene con chatbots llms y modelos agenticos",
    "En NTTDATA evalúa soluciones con LLMs y modelos agénticos mediante APIs y métricas. En el Hospital Rezola validó un chatbot basado en LLMs y Python, y en Grupo Drago participó en integraciones con modelos de IA usando LangChain y Python.",
  ],
  [
    "que lenguajes y bases de datos utiliza",
    "Trabaja con TypeScript, JavaScript, Java, Python y Node.js; y con bases de datos MySQL, PostgreSQL, Oracle y SQL Server.",
  ],
  [
    "que estudios y certificaciones tiene",
    "Es Bachiller en Ingeniería de Sistemas por la UNDC. Cuenta con tres insignias de OpenAI equivalentes a diez cursos, formación en IA responsable, herramientas agénticas, Karate, Java, QA, Scrum, Git y GitHub.",
  ],
  [
    "quien es victor",
    "Victor Jean Pierre Curipaco Marquez es QA Automation Engineer con más de cuatro años de experiencia, especializado en pruebas automatizadas para API, web y aplicaciones móviles.",
  ],
  [
    "que experiencia tiene",
    "Victor tiene más de cuatro años de experiencia en QA. Actualmente trabaja en NTTDATA Europe & Latam; su trayectoria también incluye Agencia Gato, Hospital Regional Rezola y Grupo Drago.",
  ],
  [
    "que herramientas de qa utiliza",
    "Su stack principal incluye Playwright, Karate DSL, Postman y Appium; también trabaja con Selenium, Cucumber, XCUITest, accesibilidad, JMeter, Jira y Xray.",
  ],
  [
    "que formacion tiene",
    "Victor es Bachiller en Ingeniería de Sistemas por la UNDC. También cuenta con estudios de Administración Bancaria, inglés básico y formación en QA, Karate, Java, IA y metodologías ágiles.",
  ],
  [
    "como puedo contactar a victor",
    "Puedes escribirle a jeanpierrecuripaco@gmail.com, llamarlo o contactarlo por WhatsApp al +51 993 754 272, o encontrarlo en LinkedIn como jean-pierre-curipaco.",
  ],
]);

export function getPredefinedAnswer(question: string): string | null {
  return predefinedAnswers.get(normalize(question)) ?? null;
}
