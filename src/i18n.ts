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
  [site.city, 'Argentina'].filter(Boolean).join(', ') + ` · ${remote}`;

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
    linksNav: 'Enlaces',
    links: { github: 'GitHub', linkedin: 'LinkedIn', email: 'Email', cv: 'CV (PDF)' },
    sections: {
      about: 'Sobre mí',
      experience: 'Experiencia',
      cases: 'Casos de estudio',
      projects: 'Proyectos',
      stack: 'Stack',
    },
    about:
      'Full Stack Engineer con foco en TypeScript. Desarrollo software de punta a punta, con especial interés en el análisis y diseño de arquitectura: evaluar alternativas, documentar decisiones y aplicar los patrones que cada problema requiere, como procesamiento orientado a eventos, outbox, reconciliación o circuit breakers. En IA generativa, diseño soluciones que llevan los LLMs a procesos reales, desde el análisis y la extracción de datos de documentos hasta agentes con herramientas propias, con control de costos y trazabilidad. Mi experiencia se centra en integraciones entre sistemas y en el sector asegurador, y me gusta entender el problema de negocio antes de escribir código.',
    experience: [
      {
        role: 'Full Stack Engineer · Ravel',
        period: 'may. 2025 – actualidad',
        summary:
          'Plataformas SaaS para aseguradoras: investigación de fraude en siniestros y gestión de reclamos de terceros.',
        points: [
          'Diseño de integraciones seguras entre plataformas (OAuth 2.0, webhooks firmados, sincronización con outbox).',
          'IA generativa aplicada: análisis de documentos, extracción de datos y un agente que propone acciones a los tramitadores.',
          'Motores configurables de automatización de flujos y de reglas para el triage de siniestros.',
          'Infraestructura en AWS con CDK y pipelines de CI/CD.',
        ],
      },
      {
        role: 'Desarrollador Full Stack · Analista Funcional · Freelance',
        period: 'sep. 2023 – actualidad',
        summary:
          'Aplicaciones web a medida para una empresa industrial y para la Municipalidad de San Vicente (Misiones), desde el relevamiento con el cliente hasta el despliegue y el soporte.',
        points: [],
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
      },
      {
        name: 'Registros municipales · San Vicente, Misiones',
        summary:
          'Un registro de emprendedores y productores, y un registro deportivo con competencias y rankings. Reportes en PDF y exportación a Excel.',
        tech: 'React · Express · MySQL',
      },
    ],
    stack: [
      { label: 'Backend', items: 'TypeScript, Node.js, NestJS, Express, Prisma, TypeORM, MySQL, Jest' },
      { label: 'Frontend', items: 'React, Next.js, Tailwind CSS, shadcn/ui, TanStack Query' },
      { label: 'Cloud', items: 'AWS (CDK, SQS/SNS, Lambda, EventBridge, S3), Docker, GitHub Actions' },
      { label: 'IA', items: 'API de Anthropic (agentes y tool use), workflows con LLMs, evaluación y control de costos' },
    ],
    contact: '¿Hablamos?',
    back: 'Volver al inicio',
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
    linksNav: 'Links',
    links: { github: 'GitHub', linkedin: 'LinkedIn', email: 'Email', cv: 'Résumé (PDF)' },
    sections: {
      about: 'About',
      experience: 'Experience',
      cases: 'Case studies',
      projects: 'Projects',
      stack: 'Stack',
    },
    about:
      'Full Stack Engineer focused on TypeScript. I build software end to end, with a particular interest in architecture analysis and design: weighing alternatives, documenting decisions and applying the patterns each problem calls for, such as event-driven processing, outbox, reconciliation or circuit breakers. In generative AI, I design solutions that bring LLMs into real processes, from document analysis and data extraction to agents with custom tools, with cost control and traceability. My experience centers on system integrations and the insurance industry, and I like to understand the business problem before writing code.',
    experience: [
      {
        role: 'Full Stack Engineer · Ravel',
        period: 'May 2025 – present',
        summary:
          'SaaS platforms for insurers: claims fraud investigation and third-party claims management.',
        points: [
          'Designing secure cross-platform integrations (OAuth 2.0, signed webhooks, outbox-based sync).',
          'Applied generative AI: document analysis, data extraction and an agent that proposes actions to claims handlers.',
          'Configurable engines for workflow automation and for triaging suspicious claims.',
          'AWS infrastructure with CDK and CI/CD pipelines.',
        ],
      },
      {
        role: 'Full Stack Developer · Functional Analyst · Freelance',
        period: 'Sep 2023 – present',
        summary:
          'Custom web applications for a manufacturing company and for the Municipality of San Vicente (Misiones, Argentina), from requirements gathering with the client to deployment and support.',
        points: [],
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
      },
      {
        name: 'Municipal registries · San Vicente, Misiones',
        summary:
          'A registry of entrepreneurs and producers, and a sports registry with competitions and rankings. PDF reports and Excel export.',
        tech: 'React · Express · MySQL',
      },
    ],
    stack: [
      { label: 'Backend', items: 'TypeScript, Node.js, NestJS, Express, Prisma, TypeORM, MySQL, Jest' },
      { label: 'Frontend', items: 'React, Next.js, Tailwind CSS, shadcn/ui, TanStack Query' },
      { label: 'Cloud', items: 'AWS (CDK, SQS/SNS, Lambda, EventBridge, S3), Docker, GitHub Actions' },
      { label: 'AI', items: 'Anthropic API (agents and tool use), LLM workflows, evaluation and cost control' },
    ],
    contact: "Let's talk",
    back: 'Back to home',
    otherCases: 'Other case studies',
  },
} as const;
