/* ==========================================================================
   DATOS REALES DEL PORTAFOLIO — HENRIK ANDERSON OLOROSO GARCÍA
   ========================================================================== */

const FALLBACK_TECH_GLYPH =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><polygon points="12,2 21,7 21,17 12,22 3,17 3,7"/><circle cx="12" cy="12" r="2.5" fill="currentColor" stroke="none"/></svg>';

export const TECH_ICONS = {
  'Node.js': '<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" alt="Node.js" loading="lazy">',
  Express: '<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" alt="Express" style="filter: invert(1);" loading="lazy">',
  'Express 5': '<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" alt="Express 5" style="filter: invert(1);" loading="lazy">',
  JavaScript: '<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JavaScript" loading="lazy">',
  TypeScript: '<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" alt="TypeScript" loading="lazy">',
  Python: '<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" alt="Python" loading="lazy">',
  PostgreSQL: '<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" alt="PostgreSQL" loading="lazy">',
  'PL/pgSQL': '<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-plain.svg" alt="PL/pgSQL" loading="lazy">',
  MySQL: '<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" alt="MySQL" loading="lazy">',
  MongoDB: '<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" alt="MongoDB" loading="lazy">',
  Redis: '<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg" alt="Redis" loading="lazy">',
  Docker: '<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" alt="Docker" loading="lazy">',
  Git: '<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" alt="Git" loading="lazy">',
  Firebase: '<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" alt="Firebase" loading="lazy">',
  HTML5: '<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" alt="HTML5" loading="lazy">',
  CSS3: '<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" alt="CSS3" loading="lazy">',
  'C++': '<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" alt="C++" loading="lazy">',
  Qdrant: '<svg viewBox="0 0 24 24" fill="none" stroke="#FF007A" stroke-width="2" aria-hidden="true"><polygon points="12,2 21,7 21,17 12,22 3,17 3,7"/><circle cx="12" cy="12" r="3" fill="#00F0FF" stroke="none"/></svg>',
  GitHub: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>',
  Postman: '<svg viewBox="0 0 24 24" fill="none" stroke="#FF6C37" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9 12l6-4-2 6-4-2z" fill="#FF6C37" stroke="none"/></svg>',
  Bruno: '<svg viewBox="0 0 24 24" fill="none" stroke="#F59E0B" stroke-width="2" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12h8M12 8v8"/></svg>',
  'JWT & Security': '<svg viewBox="0 0 24 24" fill="none" stroke="#00FF88" stroke-width="2" aria-hidden="true"><path d="M12 2l7 4v6c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-4z"/><circle cx="12" cy="11" r="2.2" fill="#00F0FF" stroke="none"/></svg>',
  JWT: '<svg viewBox="0 0 24 24" fill="none" stroke="#00FF88" stroke-width="2" aria-hidden="true"><path d="M12 2l7 4v6c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-4z"/><circle cx="12" cy="11" r="2.2" fill="#00F0FF" stroke="none"/></svg>',
  Security: '<svg viewBox="0 0 24 24" fill="none" stroke="#00FF88" stroke-width="2" aria-hidden="true"><path d="M12 2l7 4v6c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-4z"/></svg>',
  n8n: '<svg viewBox="0 0 24 24" fill="#EA4B71" aria-hidden="true"><circle cx="12" cy="4.5" r="2.6"/><circle cx="5" cy="13" r="2.6"/><circle cx="19" cy="13" r="2.6"/><circle cx="12" cy="19.5" r="2.6"/></svg>',
  'Gemini API': '<svg viewBox="0 0 24 24" fill="none" stroke="#00F0FF" stroke-width="2" aria-hidden="true"><path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2Z"/></svg>',
  Gemini: '<svg viewBox="0 0 24 24" fill="none" stroke="#00F0FF" stroke-width="2" aria-hidden="true"><path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2Z"/></svg>',
  'Prompt Design & IA': '<img src="assets/img/ia.svg" alt="Prompt Design & IA" loading="lazy">',
  WebSockets: '<svg viewBox="0 0 24 24" fill="none" stroke="#00F0FF" stroke-width="2" aria-hidden="true"><path d="M7 17L17 7M17 7H9M17 7V15M4 12a8 8 0 0 1 8-8"/></svg>'
};

export function renderTechIcon(techName) {
  return TECH_ICONS[techName] || FALLBACK_TECH_GLYPH;
}

export const PORTFOLIO_DATA = {
  profile: {
    name: 'Henrik Anderson Oloroso García',
    handle: 'Anderson-Oloroso',
    locationEs: 'Ciudad de Guatemala, Guatemala',
    locationEn: 'Guatemala City, Guatemala',
    englishLevel: 'C1',
    repoCount: 51,
    roleEs: 'Técnico en Desarrollo de Software · Backend, Datos & Ciberseguridad',
    roleEn: 'Software Development Technician · Backend, Data & Cybersecurity',
    summaryEs:
      'Construyo APIs REST modulares en Node.js y Express, bases de datos relacionales normalizadas (PostgreSQL / MySQL), entornos reproducibles con Docker Compose y asistentes RAG conectados a Qdrant, Google Gemini y n8n con seguridad en la frontera.',
    summaryEn:
      'I build modular REST APIs in Node.js and Express, normalized relational databases (PostgreSQL / MySQL), reproducible Docker Compose stacks, and grounded RAG assistants powered by Qdrant, Google Gemini, and n8n with boundary security.',
    bioEs:
      'Técnico en desarrollo de software radicado en Ciudad de Guatemala con dominio de inglés C1. Me especializo en arquitecturas desacopladas por capas (routes → controllers → services → repositories), modelado relacional Data-First, búsqueda vectorial híbrida en Qdrant y automatización con n8n bajo estándares sólidos de seguridad y pruebas reproducibles.',
    bioEn:
      'Software development technician based in Guatemala City with C1 English fluency. I focus on layered decoupled architectures (routes → controllers → services → repositories), Data-First relational modeling, hybrid vector retrieval in Qdrant, and n8n automation reinforced with boundary security and reproducible testing.',
    githubUrl: 'https://github.com/Anderson-Oloroso',
    linkedinUrl: 'https://linkedin.com/in/Anderson-oloroso',
    email: 'o.and871@gmail.com',
    cvPath: 'assets/cv/CV_Personalizado_Henrik_Anderson_Oloroso.pdf',
    avatarPath: 'assets/img/Hnk.jpeg'
  },

  experience: [
    {
      id: 'softplus',
      companyEs: 'SoftPlus · 2026 — En desarrollo',
      companyEn: 'SoftPlus · 2026 — In progress',
      roleEs: 'Desarrollador Backend — OMS',
      roleEn: 'Backend Developer — OMS',
      badgeEs: 'ACTIVO // OMS BACKEND',
      badgeEn: 'ACTIVE // OMS BACKEND',
      color: '#00F0FF',
      layers: ['Routes & Validation', 'OMS Core Services', 'Redis + WebSockets', 'SQL & Docker Stack'],
      m1LabelEs: 'Tiempo Real & Caché',
      m1LabelEn: 'Real-Time & Cache',
      m1Val: 'Redis + WS',
      m2LabelEs: 'Despliegue & Datos',
      m2LabelEn: 'Deploy & Data',
      m2Val: 'Docker + SQL',
      descEs:
        'OMS Backend (sistema de gestión de órdenes): diseño y normalización de base de datos, validaciones estrictas de frontera, manejo centralizado de errores, Redis, WebSockets en tiempo real, despliegue reproducible con Docker y pruebas a la medida de cada servicio.',
      descEn:
        'OMS Backend (Order Management System): relational schema normalization, strict boundary validation, centralized error handling, Redis caching, real-time WebSockets, reproducible Docker deployment, and tailored service testing.',
      tags: ['Node.js', 'Redis', 'WebSockets', 'Docker']
    },
    {
      id: 'alba',
      companyEs: 'Campuslands GT · 2026 — En desarrollo',
      companyEn: 'Campuslands GT · 2026 — In progress',
      roleEs: 'Desarrollador Backend & Scrum Máster — ALBA',
      roleEn: 'Backend Developer & Scrum Master — ALBA',
      badgeEs: 'SALUD & AGILE // ALBA',
      badgeEn: 'HEALTH & AGILE // ALBA',
      color: '#00FF88',
      layers: ['QR Role Pairing', 'Firebase Auth', 'Medication Alerts', 'Scrum Sprint Sync'],
      m1LabelEs: 'Vinculación Segura',
      m1LabelEn: 'Secure Pairing',
      m1Val: 'QR + Roles',
      m2LabelEs: 'Motor Clínico',
      m2LabelEn: 'Clinical Engine',
      m2Val: 'Firebase RT',
      descEs:
        'Desarrollo backend y coordinación ágil de ALBA, plataforma de salud y adherencia farmacológica para adultos mayores, cuidadores y personal médico. Servicios en Firebase, recordatorios dinámicos, detección de caídas y vinculación de roles por código QR.',
      descEn:
        'Backend development and agile Scrum leadership for ALBA, a health and medication adherence platform serving older adults, caregivers, and medical staff. Firebase services, dynamic reminders, fall detection, and QR role pairing.',
      tags: ['Node.js', 'Firebase', 'QR Auth', 'Scrum']
    }
  ],

  stackMeters: [
    {
      id: 'backend',
      labelEs: 'Backend & APIs',
      labelEn: 'Backend & APIs',
      percent: 90,
      color: '#00F0FF'
    },
    {
      id: 'data',
      labelEs: 'Datos & Vectorial',
      labelEn: 'Data & Vector',
      percent: 89,
      color: '#00FF88'
    },
    {
      id: 'devops',
      labelEs: 'DevOps & IA Aplicada',
      labelEn: 'DevOps & Applied AI',
      percent: 86,
      color: '#FF007A'
    }
  ],

  stackItems: [
    {
      id: 'nodejs',
      name: 'Node.js',
      category: 'backend',
      mastery: 92,
      color: '#00FF88',
      noteEs: 'Runtime principal v20+ ESM para APIs de alta concurrencia y servicios modulares.',
      noteEn: 'Primary v20+ ESM runtime for high-concurrency REST APIs and modular services.'
    },
    {
      id: 'express',
      name: 'Express',
      category: 'backend',
      mastery: 90,
      color: '#00F0FF',
      noteEs: 'Enrutamiento desacoplado, middlewares de seguridad, DTOs y manejo centralizado de errores.',
      noteEn: 'Decoupled routing, boundary security middlewares, DTOs, and centralized error handling.'
    },
    {
      id: 'javascript',
      name: 'JavaScript',
      category: 'backend',
      mastery: 92,
      color: '#FFD600',
      noteEs: 'ES Modules nativos en backend y frontend Vanilla sin dependencias innecesarias.',
      noteEn: 'Native ES Modules across backend services and zero-bloat Vanilla frontend systems.'
    },
    {
      id: 'python',
      name: 'Python',
      category: 'backend',
      mastery: 85,
      color: '#38BDF8',
      noteEs: 'Automatización, criptografía aplicada (Fernet/SHA-256) y lógica de datos.',
      noteEn: 'Automation scripting, applied cryptography (Fernet/SHA-256), and structured data logic.'
    },
    {
      id: 'typescript',
      name: 'TypeScript',
      category: 'backend',
      mastery: 78,
      color: '#3B82F6',
      noteEs: 'Tipado estricto para contratos de servicios y mantenibilidad de código.',
      noteEn: 'Strict static typing for service contracts and long-term maintainability.'
    },
    {
      id: 'jwt-security',
      name: 'JWT & Security',
      category: 'backend',
      mastery: 86,
      color: '#00FF88',
      noteEs: 'Autenticación stateless, bcrypt, RBAC, CORS, express-validator y express-rate-limit.',
      noteEn: 'Stateless auth, bcrypt hashing, RBAC, CORS, express-validator, and rate limiting.'
    },
    {
      id: 'postgresql',
      name: 'PostgreSQL',
      category: 'data',
      mastery: 90,
      color: '#00F0FF',
      noteEs: 'Modelado relacional normalizado, separación ddl/dml/dql e índices analíticos.',
      noteEn: 'Normalized relational modeling, strict ddl/dml/dql separation, and query indexing.'
    },
    {
      id: 'plpgsql',
      name: 'PL/pgSQL',
      category: 'data',
      mastery: 86,
      color: '#38BDF8',
      noteEs: 'Procedimientos almacenados, funciones transaccionales y triggers de integridad.',
      noteEn: 'Stored procedures, transactional routines, and data integrity triggers.'
    },
    {
      id: 'mysql',
      name: 'MySQL',
      category: 'data',
      mastery: 90,
      color: '#FF5E00',
      noteEs: 'Connection Pools con mysql2, transacciones ACID y consultas parametrizadas.',
      noteEn: 'Connection pools with mysql2, ACID transactions, and parameterized queries.'
    },
    {
      id: 'qdrant',
      name: 'Qdrant',
      category: 'data',
      mastery: 85,
      color: '#FF007A',
      noteEs: 'Búsqueda semántica vectorial con filtrado híbrido por payload en sistemas RAG.',
      noteEn: 'Semantic vector retrieval with hybrid payload filtering for grounded RAG pipelines.'
    },
    {
      id: 'mongodb',
      name: 'MongoDB',
      category: 'data',
      mastery: 80,
      color: '#10B981',
      noteEs: 'Persistencia documental y memoria conversacional para asistentes de IA.',
      noteEn: 'Document persistence and conversational memory stores for AI assistants.'
    },
    {
      id: 'redis',
      name: 'Redis',
      category: 'data',
      mastery: 82,
      color: '#EF4444',
      noteEs: 'Caché en memoria, estados efímeros y soporte para eventos en tiempo real.',
      noteEn: 'In-memory caching, ephemeral state, and real-time event coordination.'
    },
    {
      id: 'docker',
      name: 'Docker',
      category: 'devops',
      mastery: 88,
      color: '#00F0FF',
      noteEs: 'Contenerización reproducible con Dockerfile y Docker Compose multi-servicio.',
      noteEn: 'Reproducible multi-service container orchestration via Dockerfile and Docker Compose.'
    },
    {
      id: 'n8n',
      name: 'n8n',
      category: 'devops',
      mastery: 86,
      color: '#FF007A',
      noteEs: 'Orquestación de flujos webhook, pipelines RAG versionados y bots empresariales.',
      noteEn: 'Webhook workflow orchestration, versioned RAG pipelines, and enterprise bots.'
    },
    {
      id: 'gemini',
      name: 'Gemini API',
      category: 'devops',
      mastery: 85,
      color: '#7000FF',
      noteEs: 'Embeddings gemini-embedding-001 (@google/genai) y prompts con rol inalterable.',
      noteEn: 'gemini-embedding-001 (@google/genai) embeddings and immutable system-role prompts.'
    },
    {
      id: 'git',
      name: 'Git',
      category: 'devops',
      mastery: 90,
      color: '#FF5E00',
      noteEs: 'Flujo Gitflow por ramas de feature, integración limpia e historial trazable.',
      noteEn: 'Clean Gitflow branching, atomic commits, and traceable release history.'
    },
    {
      id: 'bruno',
      name: 'Bruno',
      category: 'devops',
      mastery: 86,
      color: '#FFD600',
      noteEs: 'Colecciones HTTP versionadas junto al código fuente para pruebas reproducibles.',
      noteEn: 'Git-friendly HTTP request collections alongside source code for repeatable API testing.'
    },
    {
      id: 'postman',
      name: 'Postman',
      category: 'devops',
      mastery: 88,
      color: '#FF5E00',
      noteEs: 'Validación de contratos REST, variables de entorno y suites de endpoints.',
      noteEn: 'REST contract verification, environment variables, and endpoint test suites.'
    }
  ],

  projects: [
    {
      id: 'orion-link-backend',
      sectorCode: 'SEC-01',
      badge: 'ISP CRM & MySQL 8',
      categories: ['backend', 'databases', 'security', 'devops'],
      titleEs: 'Orion Link — CRM Técnico y Operaciones ISP (FTTH)',
      titleEn: 'Orion Link — FTTH ISP Technical Support CRM',
      summaryEs:
        'API REST 100% OOP en Node.js + Express 5 y MySQL 8 InnoDB (13 tablas) para diagnóstico óptico remoto (dBm), detección de fallas NAP y despacho de cuadrillas.',
      summaryEn:
        '100% OOP Node.js + Express 5 and MySQL 8 InnoDB (13-table) REST API for FTTH optical diagnostics (dBm), NAP outage correlation, and field crew dispatch.',
      architectureEs:
        'Clases base abstractas (BaseRepository/Service/Controller/DTO), JWT dual en cookie HttpOnly + Bearer con RBAC (4 roles), triggers, procedimientos SQL, Docker y Bruno.',
      architectureEn:
        'Abstract OOP base layers, dual HttpOnly cookie + Bearer JWT with 4-role RBAC, MySQL triggers and stored procedures, Docker Compose, and Bruno test suites.',
      tags: ['Node.js', 'Express 5', 'MySQL', 'Docker'],
      image: 'assets/img/projects/orion-link-cover.jpg',
      logo: 'assets/img/projects/logos/orion-link-logo.png',
      repoUrl: 'https://github.com/Anderson-Oloroso/orion-link-backend',
      syncPercent: 100
    },
    {
      id: 'qtrail',
      sectorCode: 'SEC-02',
      badge: 'RAG & Vector Search',
      categories: ['backend', 'databases', 'ai'],
      titleEs: 'QTrail — Notas con Búsqueda Semántica Híbrida',
      titleEn: 'QTrail — Semantic Hybrid Search Notes',
      summaryEs:
        'API REST por capas en Express 5 conectada a Qdrant y embeddings gemini-embedding-001 (@google/genai) con filtrado híbrido por payload.',
      summaryEn:
        'Layered Express 5 REST API powered by Qdrant vector storage and gemini-embedding-001 (@google/genai) embeddings with hybrid payload filtering.',
      architectureEs:
        'Separación estricta routes → controllers → services → repositories con manejo centralizado de errores y búsqueda semántica indexada.',
      architectureEn:
        'Strict layered architecture (routes → controllers → services → repositories) with centralized error handling and indexed semantic search.',
      tags: ['Node.js', 'Express 5', 'Qdrant', 'Gemini API'],
      image: 'assets/img/projects/qtrail-cover.jpg',
      repoUrl: 'https://github.com/Anderson-Oloroso/qtrail',
      syncPercent: 100
    },
    {
      id: 'minerva-backend',
      sectorCode: 'SEC-03',
      badge: 'Backend & Docker',
      categories: ['backend', 'databases', 'devops', 'security'],
      titleEs: 'Minerva Lib — API Empresarial de Biblioteca y Ventas',
      titleEn: 'Minerva Lib — Enterprise Library & Sales API',
      summaryEs:
        'Backend en Node.js + Express + MySQL2 con autenticación JWT/Passport, bcrypt, roles admin/usuario, express-rate-limit, Docker Compose y Bruno.',
      summaryEn:
        'Node.js + Express + MySQL2 backend featuring JWT/Passport auth, bcrypt hashing, role-based access, rate limiting, Docker Compose, and Bruno tests.',
      architectureEs:
        'Connection Pools en MySQL, validación de frontera con express-validator, colecciones HTTP versionadas en bruno/ y despliegue contenerizado.',
      architectureEn:
        'MySQL connection pools, boundary validation via express-validator, versioned Bruno HTTP test collections, and containerized deployment.',
      tags: ['Node.js', 'MySQL', 'JWT', 'Docker'],
      image: 'assets/img/projects/minerva-cover.jpg',
      logo: 'assets/img/projects/logos/minerva-logo-dark.png',
      diagram: 'assets/img/projects/minerva-diagram.png',
      repoUrl: 'https://github.com/Anderson-Oloroso/minerva-backend',
      syncPercent: 100
    },
    {
      id: 'karenflix-backend',
      sectorCode: 'SEC-04',
      badge: 'Media Catalog API',
      categories: ['backend', 'databases', 'security', 'devops'],
      titleEs: 'KarenFlix — API de Catálogo Multimedia y Reseñas',
      titleEn: 'KarenFlix — Media Catalog & Reviews API',
      summaryEs:
        'API REST para catálogo de cine, series y anime en Node.js + Express con MySQL 8 InnoDB, autenticación Passport JWT, bcrypt, Swagger y Docker.',
      summaryEn:
        'REST API for movies, series, and anime built with Node.js + Express and MySQL 8 InnoDB, featuring Passport JWT auth, bcrypt, Swagger UI, and Docker.',
      architectureEs:
        'Esquema relacional MySQL2/promise con validación SemVer al arranque, express-rate-limit, documentación OpenAPI interactiva y contenedorización reproducible.',
      architectureEn:
        'Relational MySQL2/promise schema with startup SemVer validation, express-rate-limit, interactive OpenAPI docs, and reproducible containers.',
      tags: ['Node.js', 'Express', 'MySQL', 'JWT'],
      image: 'assets/img/projects/karenflix-cover.jpg',
      diagram: 'assets/img/projects/karenflix-diagram.png',
      repoUrl: 'https://github.com/Anderson-Oloroso/karenflix-backend',
      syncPercent: 100
    },
    {
      id: 'tessa',
      sectorCode: 'SEC-05',
      badge: 'AI Agent & RAG',
      categories: ['ai', 'databases'],
      titleEs: 'Tessa — Asistente Virtual RAG para Tech Solutions',
      titleEn: 'Tessa — RAG Virtual Assistant for Tech Solutions',
      summaryEs:
        'Chatbot empresarial en n8n con rol inalterable, recuperación semántica en Qdrant, Google Gemini y memoria conversacional en MongoDB.',
      summaryEn:
        'Enterprise n8n chatbot enforcing an immutable system role, Qdrant semantic retrieval, Google Gemini LLM, and MongoDB conversation memory.',
      architectureEs:
        'Pipeline RAG con fundamentación estricta sobre catálogo y reglas de negocio en Qdrant para evitar respuestas fuera de contexto.',
      architectureEn:
        'Grounded RAG pipeline retrieving verified product and policy context from Qdrant to prevent out-of-domain hallucinations.',
      tags: ['n8n', 'Qdrant', 'Gemini', 'MongoDB'],
      image: 'assets/img/projects/tessa-cover.jpg',
      repoUrl: 'https://github.com/Anderson-Oloroso/tessa',
      syncPercent: 100
    },
    {
      id: 'lueurfle-n8n-rag',
      sectorCode: 'SEC-06',
      badge: 'Infra RAG & n8n',
      categories: ['ai', 'devops', 'databases'],
      titleEs: 'Lueurfle RAG — Pipeline Vectorial Desacoplado',
      titleEn: 'Lueurfle RAG — Decoupled Vector Pipeline',
      summaryEs:
        'Repositorio dedicado de automatización e infraestructura IA con flujos n8n versionados, Qdrant y orquestación mediante Docker Compose.',
      summaryEn:
        'Dedicated AI automation and infrastructure repository with versioned n8n workflows, Qdrant storage, and Docker Compose orchestration.',
      architectureEs:
        'Arquitectura desacoplada por dominio separando la capa de flujo RAG e indexación vectorial del backend transaccional.',
      architectureEn:
        'Domain-decoupled architecture isolating the RAG workflow and vector indexing layer from the transactional backend.',
      tags: ['n8n', 'Qdrant', 'Docker', 'RAG'],
      image: 'assets/img/projects/lueurfle-cover.jpg',
      logo: 'assets/img/projects/logos/lueur-logo-dark.svg',
      repoUrl: 'https://github.com/Anderson-Oloroso/lueurfle-n8n-rag',
      syncPercent: 100
    },
    {
      id: 'master-pass',
      sectorCode: 'SEC-07',
      badge: 'Cybersecurity',
      categories: ['security', 'backend'],
      titleEs: 'MasterPass — Gestor Criptográfico de Contraseñas',
      titleEn: 'MasterPass — Cryptographic Password Vault',
      summaryEs:
        'Aplicación de escritorio en Python con cifrado simétrico AES-128 (Fernet), validación stateless de PIN por SHA-256 y generación de alta entropía.',
      summaryEn:
        'Python desktop password vault using AES-128 Fernet symmetric encryption, stateless SHA-256 master PIN checks, and OS-level secrets entropy.',
      architectureEs:
        'Cero almacenamiento en texto plano; el módulo secrets genera llaves seguras y la interfaz muestra credenciales en sesión única.',
      architectureEn:
        'Zero plaintext storage; OS secrets module generates high-entropy passwords with single-session visual exposure.',
      tags: ['Python', 'AES-128', 'SHA-256', 'Security'],
      image: 'assets/img/projects/master-pass-cover.jpg',
      repoUrl: 'https://github.com/Anderson-Oloroso/master-pass',
      syncPercent: 100
    },
    {
      id: 'node-express-core',
      sectorCode: 'SEC-08',
      badge: 'Architecture',
      categories: ['backend', 'security', 'devops'],
      titleEs: 'Node Express Core — Patrones Backend y Seguridad',
      titleEn: 'Node Express Core — Backend Patterns & Security',
      summaryEs:
        'Entorno modular en Docker Compose con 6 módulos progresivos: MySQL2 Pools, DTOs, MVC, Cookies seguras, Rate Limiting y JWT con Passport.',
      summaryEn:
        'Dockerized modular lab covering 6 progressive services: MySQL2 pools, DTOs, MVC, secure cookies, rate limiting, and Passport JWT auth.',
      architectureEs:
        'Módulos ejecutables de forma independiente sobre Node.js 20 LTS ESM con pruebas HTTP versionadas en Bruno.',
      architectureEn:
        'Independently runnable Node.js 20 LTS ESM modules backed by versioned Bruno HTTP request collections.',
      tags: ['Node.js', 'Express', 'MySQL', 'Docker'],
      image: 'assets/img/projects/node-express-core-cover.jpg',
      repoUrl: 'https://github.com/Anderson-Oloroso/node-express-core',
      syncPercent: 100
    },
    {
      id: 'nexo-bot',
      sectorCode: 'SEC-09',
      badge: 'AI Frontend ESM',
      categories: ['ai', 'backend'],
      titleEs: 'Nexo-Bot — Interfaz Modular para Google Gemini',
      titleEn: 'Nexo-Bot — Modular Google Gemini Client',
      summaryEs:
        'Cliente web ligero en Vanilla JS ES Modules conectado a la API REST de Google Gemini con renderizado Markdown sanitizado y esquema BYOK.',
      summaryEn:
        'Lightweight Vanilla JS ES Modules web app consuming the Google Gemini REST API with sanitized Markdown rendering and BYOK key safety.',
      architectureEs:
        'Cero credenciales en el repositorio: almacenamiento local de llave en navegador y módulos desacoplados sin frameworks pesados.',
      architectureEn:
        'Zero repository credentials: local browser key storage and clean modular ES6 components with zero runtime bloat.',
      tags: ['JavaScript', 'Gemini API', 'ESM', 'Security'],
      image: 'assets/img/projects/nexo-night.png',
      logo: 'assets/img/projects/logos/nexo-icon.png',
      repoUrl: 'https://github.com/Anderson-Oloroso/nexo-bot',
      syncPercent: 100
    },
    {
      id: 'tech-zone',
      sectorCode: 'SEC-10',
      badge: 'PostgreSQL',
      categories: ['databases'],
      titleEs: 'TechZone — Modelo Relacional en PostgreSQL',
      titleEn: 'TechZone — PostgreSQL Relational Architecture',
      summaryEs:
        'Modelo relacional normalizado para tienda tecnológica con separación estricta ddl/, dml/ (rutinas PL/pgSQL), dql/ e índices de consulta.',
      summaryEn:
        'Normalized relational schema for a tech store following strict ddl/, dml/ (PL/pgSQL stored routines), and dql/ analytical query separation.',
      architectureEs:
        'Diseñado bajo metodología Data First a partir de requerimientos y diagrama ER antes de escribir procedimientos almacenados.',
      architectureEn:
        'Built under a Data-First workflow starting from business requirements and ER modeling prior to stored procedures.',
      tags: ['PostgreSQL', 'PL/pgSQL', 'ER Model', 'SQL'],
      image: 'assets/img/projects/tech-zone-cover.jpg',
      repoUrl: 'https://github.com/Anderson-Oloroso/tech-zone',
      syncPercent: 100
    },
    {
      id: 'countries-express-rate-limit',
      sectorCode: 'SEC-11',
      badge: 'API & Rate Limit',
      categories: ['backend', 'security', 'devops'],
      titleEs: 'Countries API — Control de Tráfico y Validación',
      titleEn: 'Countries API — Rate Limiting & Validation',
      summaryEs:
        'Servicio REST CRUD con validación de entradas, protección contra abuso mediante express-rate-limit y despliegue limpio en contenedor.',
      summaryEn:
        'CRUD REST service featuring strict input validation, abuse protection via express-rate-limit, and containerized execution.',
      architectureEs:
        'Middlewares encadenados para sanitización, limitación de tasa por IP y respuestas HTTP consistentes.',
      architectureEn:
        'Chained middlewares for payload validation, per-IP request throttling, and consistent HTTP error contracts.',
      tags: ['Express', 'Rate Limit', 'Docker', 'REST'],
      image: 'assets/img/projects/countries-cover.jpg',
      repoUrl: 'https://github.com/Anderson-Oloroso/countries-express-rate-limit',
      syncPercent: 100
    },
    {
      id: 'proyecto-tutorbot',
      sectorCode: 'SEC-12',
      badge: 'n8n & Telegram',
      categories: ['ai', 'devops'],
      titleEs: 'TutorBot — Automatización de Tutorías en Telegram',
      titleEn: 'TutorBot — Telegram Tutoring Automation',
      summaryEs:
        'Flujo en n8n mediante webhooks de Telegram para emparejar estudiantes con tutores disponibles y registrar seguimiento automatizado.',
      summaryEn:
        'n8n workflow orchestrated via Telegram webhooks to match students with available tutors and log structured follow-up records.',
      architectureEs:
        'Integración asíncrona basada en eventos webhook, enrutamiento de disponibilidad y notificaciones en tiempo real.',
      architectureEn:
        'Event-driven webhook integration handling availability routing and real-time Telegram notifications.',
      tags: ['n8n', 'Telegram API', 'Webhooks', 'Automation'],
      image: 'assets/img/tutorbot.jpg',
      repoUrl: 'https://github.com/Anderson-Oloroso/proyecto-tutorbot',
      syncPercent: 100
    },
    {
      id: 'hydra-gym',
      sectorCode: 'SEC-13',
      badge: 'Node.js & MySQL',
      categories: ['backend', 'databases'],
      titleEs: 'HYDRA GYM — Sistema Modular de Gestión',
      titleEn: 'HYDRA GYM — Modular Gym Management',
      summaryEs:
        'Aplicación modular en Node.js con persistencia en MySQL para administrar clientes, planes, membresías, nutrición y balance financiero.',
      summaryEn:
        'Modular Node.js application backed by MySQL persistence for managing members, plans, nutrition tracking, and financial balances.',
      architectureEs:
        'Separación por módulos funcionales con cálculos deterministas de ingresos, egresos y vigencia de membresías.',
      architectureEn:
        'Feature-modular design with deterministic income/expense calculations and membership lifecycle persistence.',
      tags: ['Node.js', 'JavaScript', 'MySQL', 'Architecture'],
      image: 'assets/img/projects/hydra-gym-cover.jpg',
      repoUrl: 'https://github.com/Anderson-Oloroso/hydra-gym',
      syncPercent: 100
    },
    {
      id: 'inventario-tienda',
      sectorCode: 'SEC-14',
      badge: 'Python App',
      categories: ['backend'],
      titleEs: 'Sistema de Gestión de Inventario — Python',
      titleEn: 'Inventory Management System — Python',
      summaryEs:
        'Aplicación estructurada en Python con operaciones CRUD completas sobre existencias y cálculo agregado del valor total del inventario.',
      summaryEn:
        'Structured Python application providing full CRUD stock operations and aggregate inventory valuation calculations.',
      architectureEs:
        'Separación limpia entre captura de entrada, reglas de validación de inventario y reporte de métricas.',
      architectureEn:
        'Clean separation between input handling, inventory validation rules, and aggregate reporting.',
      tags: ['Python', 'CRUD', 'Data Structures'],
      image: 'assets/img/projects/inventario-cover.jpg',
      repoUrl: 'https://github.com/Anderson-Oloroso/inventario-tienda',
      syncPercent: 100
    }
  ],

  githubContributions: {
    total: 2419,
    series: [
      { month: '2026-02', labelEs: 'Feb', labelEn: 'Feb', count: 40 },
      { month: '2026-03', labelEs: 'Mar', labelEn: 'Mar', count: 32 },
      { month: '2026-04', labelEs: 'Abr', labelEn: 'Apr', count: 43 },
      { month: '2026-05', labelEs: 'May', labelEn: 'May', count: 48 },
      { month: '2026-06', labelEs: 'Jun', labelEn: 'Jun', count: 37 },
      { month: '2026-07', labelEs: 'Jul', labelEn: 'Jul', count: 268 },
      { month: '2026-08', labelEs: 'Ago', labelEn: 'Aug', count: 390 },
      { month: '2026-09', labelEs: 'Sep', labelEn: 'Sep', count: 178 },
      { month: '2026-10', labelEs: 'Oct', labelEn: 'Oct', count: 538 },
      { month: '2026-11', labelEs: 'Nov', labelEn: 'Nov', count: 845 }
    ]
  },

  hobbies: [
    {
      id: 'futsal',
      labelEs: 'Futsal',
      labelEn: 'Futsal',
      tagEs: 'Deporte & Sincronización',
      tagEn: 'Sport & Synchronization',
      storyEs: 'Espacios dinámicos, toma de decisiones rápida y coordinación milimétrica en equipo.',
      storyEn: 'Dynamic spaces, rapid decision-making, and tight squad coordination.',
      image: 'assets/img/hobbies/futsal.jpg',
      color: '#00F0FF',
      glyphSvg:
        '<svg viewBox="0 0 32 32" aria-hidden="true"><defs><radialGradient id="hg-fut" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#F8FAFC"/><stop offset="65%" stop-color="#94A3B8"/><stop offset="100%" stop-color="#1E293B"/></radialGradient></defs><circle cx="16" cy="16" r="13" fill="url(#hg-fut)" stroke="#00F0FF" stroke-width="1.4"/><polygon points="16,9 21,13 19,19 13,19 11,13" fill="#0F172A"/><path d="M16 3v6M27 11l-6 2M23 25l-4-6M9 25l4-6M5 11l6 2" stroke="#0F172A" stroke-width="1.4" stroke-linecap="round"/></svg>'
    },
    {
      id: 'codm',
      labelEs: 'Call of Duty: Mobile',
      labelEn: 'Call of Duty: Mobile',
      tagEs: 'Estrategia & Reflejos',
      tagEn: 'Strategy & Reflexes',
      storyEs: 'Coordinación táctica, reflejos bajo presión y comunicación clara de escuadra.',
      storyEn: 'Tactical coordination, sharp reflexes under pressure, and clear squad comms.',
      image: 'assets/img/hobbies/codm.jpg',
      color: '#FF007A',
      glyphSvg:
        '<svg viewBox="0 0 32 32" aria-hidden="true"><defs><radialGradient id="hg-cod" cx="50%" cy="50%" r="60%"><stop offset="0%" stop-color="#FF007A" stop-opacity="0.45"/><stop offset="100%" stop-color="#090D16"/></radialGradient></defs><circle cx="16" cy="16" r="12" fill="url(#hg-cod)" stroke="#FF007A" stroke-width="1.5"/><circle cx="16" cy="16" r="7" fill="none" stroke="#F8FAFC" stroke-width="1.2" stroke-dasharray="3 2"/><path d="M16 2v6M16 24v6M2 16h6M24 16h6" stroke="#00F0FF" stroke-width="1.8" stroke-linecap="round"/><circle cx="16" cy="16" r="2.2" fill="#00F0FF"/></svg>'
    },
    {
      id: 'calisthenics',
      labelEs: 'Calistenia',
      labelEn: 'Calisthenics',
      tagEs: 'Disciplina & Control',
      tagEn: 'Discipline & Control',
      storyEs: 'Control corporal, constancia diaria y progresión técnica de fuerza.',
      storyEn: 'Body control, daily consistency, and progressive strength mastery.',
      image: 'assets/img/hobbies/calisthenics.jpg',
      color: '#00FF88',
      glyphSvg:
        '<svg viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="hg-cal" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#00FF88"/><stop offset="100%" stop-color="#00F0FF"/></linearGradient></defs><path d="M5 7h22" stroke="#94A3B8" stroke-width="2.4" stroke-linecap="round"/><path d="M10 7v7M22 7v7" stroke="#CBD5E1" stroke-width="1.6"/><circle cx="10" cy="19" r="5" fill="none" stroke="url(#hg-cal)" stroke-width="2.6"/><circle cx="22" cy="19" r="5" fill="none" stroke="url(#hg-cal)" stroke-width="2.6"/></svg>'
    },
    {
      id: 'reading',
      labelEs: 'Lectura',
      labelEn: 'Reading',
      tagEs: 'Perspectiva & Profundidad',
      tagEn: 'Perspective & Depth',
      storyEs: 'Nuevas perspectivas, criterio técnico y aprendizaje continuo fuera de la rutina.',
      storyEn: 'Fresh perspectives, technical judgment, and continuous deep learning.',
      image: 'assets/img/hobbies/reading.jpg',
      color: '#FFD600',
      glyphSvg:
        '<svg viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="hg-bk1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FEF08A"/><stop offset="100%" stop-color="#F59E0B"/></linearGradient></defs><path d="M4 8.5A3 3 0 0 1 7 6h9v19H7a3 3 0 0 0-3 3V8.5z" fill="url(#hg-bk1)" fill-opacity="0.22" stroke="#FFD600" stroke-width="1.6"/><path d="M28 8.5A3 3 0 0 0 25 6h-9v19h9a3 3 0 0 1 3 3V8.5z" fill="#0F172A" stroke="#FFD600" stroke-width="1.6"/><path d="M7.5 11h5M7.5 15h4M19.5 11h5M19.5 15h4" stroke="#F8FAFC" stroke-width="1.3" stroke-linecap="round"/></svg>'
    },
    {
      id: 'walking',
      labelEs: 'Caminar',
      labelEn: 'Walking',
      tagEs: 'Claridad & Enfoque',
      tagEn: 'Clarity & Focus',
      storyEs: 'Movimiento pausado para ordenar ideas complejas de arquitectura y diseño.',
      storyEn: 'Paced movement to untangle and structure complex architecture decisions.',
      image: 'assets/img/hobbies/walking.jpg',
      color: '#38BDF8',
      glyphSvg:
        '<svg viewBox="0 0 32 32" aria-hidden="true"><defs><radialGradient id="hg-cmp" cx="40%" cy="35%" r="65%"><stop offset="0%" stop-color="#38BDF8" stop-opacity="0.35"/><stop offset="100%" stop-color="#090D16"/></radialGradient></defs><circle cx="16" cy="16" r="12" fill="url(#hg-cmp)" stroke="#38BDF8" stroke-width="1.6"/><polygon points="16,6 19.5,16 16,14 12.5,16" fill="#00F0FF"/><polygon points="16,26 19.5,16 16,18 12.5,16" fill="#64748B"/><circle cx="16" cy="16" r="1.8" fill="#F8FAFC"/></svg>'
    },
    {
      id: 'family',
      labelEs: 'Familia & Amigos',
      labelEn: 'Family & Friends',
      tagEs: 'Vínculos & Equilibrio',
      tagEn: 'Bonds & Balance',
      storyEs: 'El equilibrio real entre el desarrollo de software y las personas que importan.',
      storyEn: 'Authentic balance between software development and the people who matter.',
      image: 'assets/img/hobbies/family.jpg',
      color: '#FF5E00',
      glyphSvg:
        '<svg viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="hg-fam" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FF9E00"/><stop offset="100%" stop-color="#FF5E00"/></linearGradient></defs><circle cx="11.5" cy="10" r="3.6" fill="url(#hg-fam)"/><circle cx="20.5" cy="10.5" r="3.2" fill="#F8FAFC" fill-opacity="0.85"/><path d="M5 24c0-3.6 2.9-6.2 6.5-6.2s6.5 2.6 6.5 6.2" fill="url(#hg-fam)" fill-opacity="0.85"/><path d="M15.5 24c0-3 2.3-5.2 5-5.2s5 2.2 5 5.2" fill="#F8FAFC" fill-opacity="0.65"/></svg>'
    },
    {
      id: 'nature',
      labelEs: 'Naturaleza',
      labelEn: 'Nature',
      tagEs: 'Calma & Observación',
      tagEn: 'Calm & Observation',
      storyEs: 'Desconexión consciente, calma y observación activa lejos de las pantallas.',
      storyEn: 'Intentional disconnection, stillness, and keen observation away from screens.',
      image: 'assets/img/hobbies/nature.jpg',
      color: '#10B981',
      glyphSvg:
        '<svg viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="hg-nat" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#34D399"/><stop offset="100%" stop-color="#059669"/></linearGradient></defs><circle cx="23" cy="9" r="3" fill="#FFD600" fill-opacity="0.85"/><polygon points="14,6 23,23 5,23" fill="url(#hg-nat)"/><polygon points="21,11 28,23 14,23" fill="#047857" fill-opacity="0.9"/><path d="M4 25h24" stroke="#34D399" stroke-width="1.6" stroke-linecap="round"/></svg>'
    },
    {
      id: 'adventure',
      labelEs: 'Aventuras & Adrenalina',
      labelEn: 'Adrenaline Adventures',
      tagEs: 'Reto & Energía',
      tagEn: 'Challenge & Energy',
      storyEs: 'Superación de límites, energía alta y retos fuera de la zona cómoda.',
      storyEn: 'Pushing limits, high energy, and bold challenges outside the comfort zone.',
      image: 'assets/img/hobbies/adventure.jpg',
      color: '#A855F7',
      glyphSvg:
        '<svg viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="hg-adv" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#00F0FF"/><stop offset="50%" stop-color="#A855F7"/><stop offset="100%" stop-color="#E100FF"/></linearGradient></defs><polygon points="18,3 7,17 15,17 13,29 25,14 17,14" fill="url(#hg-adv)" stroke="#F8FAFC" stroke-width="1.1" stroke-linejoin="round"/></svg>'
    }
  ]
};
