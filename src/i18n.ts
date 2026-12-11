import { site } from './site';

export const langs = ['es', 'en'] as const;
export type Lang = (typeof langs)[number];

/** Prefixes the configured `base`, so the site also works from a sub-path. */
export const withBase = (path: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}${path}`;

export const homePath = (lang: Lang) => withBase(lang === 'es' ? '/' : '/en/');

export const casePath = (lang: Lang, slug: string) =>
  withBase(lang === 'es' ? `/casos/${slug}/` : `/en/cases/${slug}/`);

/** Case entries live in `es/<slug>.md` and `en/<slug>.md`. */
export const splitCaseId = (id: string) => {
  const [lang, slug] = id.split('/');
  return { lang: lang as Lang, slug };
};

const place = (remote: string) =>
  [site.city, 'Argentina 🇦🇷 🧉'].filter(Boolean).join(', ') + ` · ${remote}`;

export const ui = {
  es: {
    htmlLang: 'es-AR',
    title: `${site.name} · Full Stack Engineer`,
    description:
      'Full Stack Engineer con foco en TypeScript, arquitectura de software e IA generativa aplicada.',
    role: 'Full Stack Engineer · TypeScript · Arquitectura e IA aplicada',
    location: place('Remoto'),
    skip: 'Saltar al contenido',
    langNav: 'Idioma',
    darkMode: 'Modo oscuro',
    live: 'En producción',
    diagram: { heading: 'El flujo, paso a paso', swipe: 'Deslizá para ver todo →', prev: 'Paso anterior', next: 'Paso siguiente', play: 'Reproducir', pause: 'Pausar' },
    linksNav: 'Enlaces',
    links: { github: 'GitHub', linkedin: 'LinkedIn', email: 'Email', whatsapp: 'WhatsApp', cv: 'CV (PDF)' },
    sections: {
      about: 'Sobre mí',
      experience: 'Experiencia',
      cases: 'Casos de estudio',
      projects: 'Proyectos',
      education: 'Educación',
      stack: 'Stack',
    },
    about:
      'Licenciado en Sistemas de Información y Full Stack Engineer. Mi formación de analista marca cómo trabajo: antes de escribir código busco entender el problema de negocio, cuestionar los supuestos y comparar alternativas. Me interesan especialmente la arquitectura de software y el diseño de sistemas: documentar por qué se elige cada camino y aplicar los patrones que cada problema requiere, como procesamiento orientado a eventos, outbox, reconciliación o circuit breakers. En IA generativa, diseño soluciones que llevan los LLMs a procesos reales, con control de costos y trazabilidad. Mi experiencia se centra en integraciones entre sistemas y en el sector asegurador.',
    proof: {
      intro: 'Fuente: confía en mí 😄',
      festejo: 'El festejo de la recibida',
      festejoAlt: 'Matías cubierto de espuma y pintura, festejando que se recibió',
      titulo: 'Firmando los títulos',
      tituloAlt: 'Matías firmando sus títulos en la Universidad Nacional de Misiones',
    },
    experience: [
      {
        role: 'Full Stack Engineer · Ravel',
        period: 'may. 2025 – actualidad',
        summary:
          'Desarrollo de punta a punta (backend, frontend, infraestructura e IA) de plataformas SaaS para aseguradoras: investigación de fraude en siniestros y gestión, negociación y acuerdo de reclamos de terceros.',
        points: [
          'Integración segura entre plataformas: servidor de autorización OAuth 2.0 (PKCE, Client Credentials, rotación de tokens), API documentada con OpenAPI, webhooks firmados y sincronización bidireccional con outbox y reconciliación.',
          'IA generativa aplicada: clasificación de documentos, extracción de datos, análisis de informes y un agente con tool use que propone acciones a los tramitadores, con control de costos y auditoría de cada ejecución.',
          'Motor configurable de automatización de flujos (grafos de nodos, modo sombra y en vivo, intervención humana, simulador) y motor de reglas para el triage de siniestros sospechosos.',
          'Grafo de conexiones entre involucrados para detectar redes de fraude.',
          'Negociación y acuerdo de reclamos: ofertas con topes, convenios con generación de PDF y firma electrónica embebida.',
          'Integraciones con aseguradoras, inspección de imágenes con IA y fuentes de datos externas (BCRA, ARCA, ENARGAS, Google Maps Platform), con colas, reintentos y circuit breakers.',
          'Normalización del modelo de datos de personas y domicilios, con migraciones masivas sobre datos productivos.',
          'Migración del frontend a Tailwind CSS y shadcn/ui, y aplicaciones de backoffice y analítica.',
          'Infraestructura como código en AWS con CDK (Lambda, EventBridge, SQS/SNS) y CI/CD en GitHub Actions con tests paralelizados y LocalStack.',
        ],
      },
      {
        role: 'Desarrollador Full Stack · Analista Funcional · Freelance',
        period: 'sep. 2023 – may. 2025',
        summary:
          'Aplicaciones web a medida para una empresa industrial y para la Municipalidad de San Vicente (Misiones), desde el relevamiento con el cliente hasta el despliegue y el soporte.',
        points: [
          'Gestión para una fábrica de muebles: proyectos con Gantt y Kanban, stock, compras y proveedores, cuentas corrientes en varias monedas, garantías y reportes financieros.',
          'Registro de Emprendedores y Productores (Municipalidad de San Vicente): emprendimientos, capacitaciones, habilitaciones y parcelas productivas, con reportes en PDF y exportación a Excel.',
          'Registro Informático Deportivo (Municipalidad de San Vicente): deportistas, clubes, competencias y resultados, con rankings por categoría, género y edad.',
        ],
      },
    ],
    casesIntro:
      'Algunas decisiones de diseño de los últimos años. Los productos son privados, así que cuento el problema y el razonamiento, sin código.',
    projects: [
      {
        name: 'Plataforma de gestión para una fábrica de muebles',
        summary:
          'Proyectos con Gantt y Kanban, stock, compras y proveedores, cuentas corrientes en varias monedas, garantías y reportes financieros. Desplegada en un VPS propio con Nginx, SSL y Cloudflare.',
        tech: 'TypeScript · React · Express · MySQL · S3',
        live: true,
      },
      {
        name: 'Registros municipales · San Vicente, Misiones',
        summary:
          'Un registro de emprendedores y productores, y un registro deportivo con competencias y rankings. Reportes en PDF y exportación a Excel.',
        tech: 'React · Express · MySQL',
      },
    ],
    education: [
      {
        degree: 'Licenciatura en Sistemas de Información',
        proof: true,
        institution: 'Universidad Nacional de Misiones',
        period: '2018 – 2023',
      },
      {
        degree: 'Analista en Sistemas de Computación',
        proof: true,
        institution: 'Universidad Nacional de Misiones',
        period: '2018 – 2023',
      },
      {
        degree: 'Técnico en Equipos e Instalaciones Electromecánicas (secundario)',
        institution: 'Instituto Línea Cuchilla',
        period: '2011 – 2017',
      },
    ],
    stack: [
      { label: 'Arquitectura', items: 'Arquitectura orientada a eventos, outbox, idempotencia, leases y fencing, circuit breakers, shadow mode, ADRs' },
      { label: 'Backend', items: 'TypeScript, Node.js, NestJS, Express, REST/OpenAPI, Zod, Jest' },
      { label: 'Datos', items: 'MySQL, Prisma, TypeORM, Kysely' },
      { label: 'Frontend', items: 'React, Next.js (SSR), Tailwind CSS, shadcn/ui, TanStack Query' },
      { label: 'Seguridad', items: 'OAuth 2.0 (servidor y cliente), PKCE, webhooks firmados con HMAC, cifrado de tokens en reposo' },
      { label: 'Cloud y DevOps', items: 'AWS (CDK, SQS/SNS, Lambda, EventBridge, S3, EC2), Docker, LocalStack, GitHub Actions, Nginx, Cloudflare' },
      { label: 'IA', items: 'API de Anthropic (tool use y agentes), extracción estructurada con LLMs, evaluación con verdad conocida, guardas contra alucinaciones' },
      { label: 'Herramientas', items: 'Claude Code, Turborepo, Git' },
    ],
    contact: '¿Hablamos?',
    back: 'Volver a casos de estudio',
    otherCases: 'Otros casos',
  },
  en: {
    htmlLang: 'en',
    title: `${site.name} · Full Stack Engineer`,
    description:
      'Full Stack Engineer focused on TypeScript, software architecture and applied generative AI.',
    role: 'Full Stack Engineer · TypeScript · Architecture & Applied AI',
    location: place('Remote'),
    skip: 'Skip to content',
    langNav: 'Language',
    darkMode: 'Dark mode',
    live: 'In production',
    diagram: { heading: 'The flow, step by step', swipe: 'Swipe to see it all →', prev: 'Previous step', next: 'Next step', play: 'Play', pause: 'Pause' },
    linksNav: 'Links',
    links: { github: 'GitHub', linkedin: 'LinkedIn', email: 'Email', whatsapp: 'WhatsApp', cv: 'Resume (PDF)' },
    sections: {
      about: 'About',
      experience: 'Experience',
      cases: 'Case studies',
      projects: 'Projects',
      education: 'Education',
      stack: 'Stack',
    },
    about:
      'Information Systems graduate (five-year degree) and Full Stack Engineer. My analyst background shapes how I work: before writing code, I try to understand the business problem, question assumptions and compare alternatives. I\'m particularly interested in software architecture and system design: documenting why each path is chosen and applying the patterns each problem calls for, such as event-driven processing, outbox, reconciliation or circuit breakers. In generative AI, I design solutions that bring LLMs into real processes, with cost control and traceability. My experience centers on system integrations and the insurance industry.',
    proof: {
      intro: 'Source: trust me 😄',
      festejo: 'The graduation celebration',
      festejoAlt: 'Matías covered in foam and paint, celebrating his graduation',
      titulo: 'Signing the diplomas',
      tituloAlt: 'Matías signing his diplomas at the Universidad Nacional de Misiones',
    },
    experience: [
      {
        role: 'Full Stack Engineer · Ravel',
        period: 'May 2025 – present',
        summary:
          'End-to-end development (backend, frontend, infrastructure and AI) of SaaS platforms for insurers: claims fraud investigation and third-party claims management, negotiation and settlement.',
        points: [
          'Secure cross-platform integration: an OAuth 2.0 authorization server (PKCE, Client Credentials, token rotation), an OpenAPI-documented API, signed webhooks and bidirectional sync with outbox and reconciliation.',
          'Applied generative AI: document classification, data extraction, report analysis and a tool-using agent that proposes actions to claims handlers, with cost control and an audit trail for every run.',
          'A configurable workflow automation engine (node graphs, shadow and live modes, human-in-the-loop, simulator) and a rules engine for triaging suspicious claims.',
          'A graph of connections between the people involved in claims, to detect fraud rings.',
          'Claims negotiation and settlement: capped offers, and agreements with PDF generation and embedded e-signature.',
          'Integrations with insurers, AI image inspection and external data sources (Argentine central bank, tax authority and gas regulator registries, Google Maps Platform), with queues, retries and circuit breakers.',
          'Normalization of the people and address data model, with large-scale migrations over production data.',
          'Frontend migration to Tailwind CSS and shadcn/ui, plus backoffice and analytics apps.',
          'Infrastructure as code on AWS with CDK (Lambda, EventBridge, SQS/SNS) and CI/CD on GitHub Actions with parallelized tests and LocalStack.',
        ],
      },
      {
        role: 'Full Stack Developer · Functional Analyst · Freelance',
        period: 'Sep 2023 – May 2025',
        summary:
          'Custom web applications for a manufacturing company and for the Municipality of San Vicente (Misiones, Argentina), from requirements gathering with the client to deployment and support.',
        points: [
          'Management platform for a furniture manufacturer: projects with Gantt and Kanban, stock, purchasing and suppliers, multi-currency accounts, warranties and financial reports.',
          'Entrepreneurs and Producers Registry (Municipality of San Vicente): businesses, training, permits and farm plots, with PDF reports and Excel export.',
          'Sports Registry (Municipality of San Vicente): athletes, clubs, competitions and results, with rankings by category, gender and age.',
        ],
      },
    ],
    casesIntro:
      'A few design decisions from recent years. The products are private, so I describe the problem and the reasoning, without code.',
    projects: [
      {
        name: 'Business management platform for a furniture manufacturer',
        summary:
          'Projects with Gantt and Kanban, stock, purchasing and suppliers, multi-currency accounts, warranties and financial reports. Deployed on a self-managed VPS with Nginx, SSL and Cloudflare.',
        tech: 'TypeScript · React · Express · MySQL · S3',
        live: true,
      },
      {
        name: 'Municipal registries · San Vicente, Misiones',
        summary:
          'A registry of entrepreneurs and producers, and a sports registry with competitions and rankings. PDF reports and Excel export.',
        tech: 'React · Express · MySQL',
      },
    ],
    education: [
      {
        degree: "Bachelor's Degree in Information Systems (5-year program)",
        proof: true,
        institution: 'Universidad Nacional de Misiones, Argentina',
        period: '2018 – 2023',
      },
      {
        degree: 'Computer Systems Analyst',
        proof: true,
        institution: 'Universidad Nacional de Misiones, Argentina',
        period: '2018 – 2023',
      },
      {
        degree: 'Electromechanical Equipment and Installations Technician (high school)',
        institution: 'Instituto Línea Cuchilla, Argentina',
        period: '2011 – 2017',
      },
    ],
    stack: [
      { label: 'Architecture', items: 'Event-driven architecture, outbox, idempotency, leases and fencing, circuit breakers, shadow mode, ADRs' },
      { label: 'Backend', items: 'TypeScript, Node.js, NestJS, Express, REST/OpenAPI, Zod, Jest' },
      { label: 'Data', items: 'MySQL, Prisma, TypeORM, Kysely' },
      { label: 'Frontend', items: 'React, Next.js (SSR), Tailwind CSS, shadcn/ui, TanStack Query' },
      { label: 'Security', items: 'OAuth 2.0 (server and client), PKCE, HMAC-signed webhooks, token encryption at rest' },
      { label: 'Cloud & DevOps', items: 'AWS (CDK, SQS/SNS, Lambda, EventBridge, S3, EC2), Docker, LocalStack, GitHub Actions, Nginx, Cloudflare' },
      { label: 'AI', items: 'Anthropic API (tool use and agents), structured extraction with LLMs, ground-truth evaluation, hallucination guards' },
      { label: 'Tools', items: 'Claude Code, Turborepo, Git' },
    ],
    contact: "Let's talk",
    back: 'Back to case studies',
    otherCases: 'Other case studies',
  },
} as const;
