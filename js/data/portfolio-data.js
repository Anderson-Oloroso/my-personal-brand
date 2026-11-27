/* ==========================================================================
   DATOS REALES DEL PORTAFOLIO — HENRIK ANDERSON OLOROSO GARCÍA
   ========================================================================== */

export const TECH_ICONS = {
  'Node.js': '<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" alt="Node.js" loading="lazy">',
  'Express': '<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" alt="Express" style="filter: invert(1);" loading="lazy">',
  'JavaScript': '<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JavaScript" loading="lazy">',
  'TypeScript': '<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" alt="TypeScript" loading="lazy">',
  'Python': '<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" alt="Python" loading="lazy">',
  'PostgreSQL': '<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" alt="PostgreSQL" loading="lazy">',
  'PL/pgSQL': '<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-plain.svg" alt="PL/pgSQL" loading="lazy">',
  'MySQL': '<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" alt="MySQL" loading="lazy">',
  'Qdrant': '<svg viewBox="0 0 24 24" fill="none" stroke="#FF007A" stroke-width="2"><polygon points="12,2 21,7 21,17 12,22 3,17 3,7"/><circle cx="12" cy="12" r="3" fill="#00F0FF" stroke="none"/></svg>',
  'MongoDB': '<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" alt="MongoDB" loading="lazy">',
  'Docker': '<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" alt="Docker" loading="lazy">',
  'Git': '<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" alt="Git" loading="lazy">',
  'GitHub': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>',
  'Postman': '<svg viewBox="0 0 24 24" fill="none" stroke="#FF6C37" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M9 12l6-4-2 6-4-2z" fill="#FF6C37" stroke="none"/></svg>',
  'Bruno': '<svg viewBox="0 0 24 24" fill="none" stroke="#F59E0B" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12h8M12 8v8"/></svg>',
  'JWT & Security': '<svg viewBox="0 0 24 24" fill="none" stroke="#00FF88" stroke-width="2"><path d="M12 2l7 4v6c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-4z"/><circle cx="12" cy="11" r="2.2" fill="#00F0FF" stroke="none"/></svg>',
  'HTML5': '<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" alt="HTML5" loading="lazy">',
  'CSS3': '<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" alt="CSS3" loading="lazy">',
  'n8n': '<svg viewBox="0 0 24 24" fill="#EA4B71"><circle cx="12" cy="4.5" r="2.6"/><circle cx="5" cy="13" r="2.6"/><circle cx="19" cy="13" r="2.6"/><circle cx="12" cy="19.5" r="2.6"/></svg>',
  'Gemini API': '<svg viewBox="0 0 24 24" fill="none" stroke="#00F0FF" stroke-width="2"><path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2Z"/></svg>',
  'Prompt Engineering': '<img src="assets/img/ia.svg" alt="Prompt Engineering" loading="lazy">',
  'C++': '<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" alt="C++" loading="lazy">'
};

export function renderTechIcon(techName) {
  return TECH_ICONS[techName] || '';
}

export const PORTFOLIO_DATA = {
  profile: {
    name: 'Henrik Anderson Oloroso García',
    handle: 'Anderson-Oloroso',
    location: 'Ciudad de Guatemala, Guatemala',
    roleEs: 'Técnico en Desarrollo de Software · Backend, Datos & Ciberseguridad',
    roleEn: 'Software Development Technician · Backend, Data & Cybersecurity',
    summaryEs:
      'Construyo APIs REST modulares en Node.js y Express, bases de datos relacionales normalizadas (PostgreSQL / MySQL), entornos reproducibles con Docker Compose y asistentes RAG conectados a Qdrant, Google Gemini y n8n con seguridad en la frontera.',
    summaryEn:
      'I build modular REST APIs in Node.js and Express, normalized relational databases (PostgreSQL / MySQL), reproducible Docker Compose stacks, and grounded RAG assistants powered by Qdrant, Google Gemini, and n8n with boundary security.',
    githubUrl: 'https://github.com/Anderson-Oloroso',
    linkedinUrl: 'https://linkedin.com/in/Anderson-oloroso',
    email: 'o.and871@gmail.com',
    cvPath: 'assets/cv/CV_Personalizado_Henrik_Anderson_Oloroso.pdf',
    avatarPath: 'assets/img/Hnk.jpeg'
  },

  experience: [
    {
      id: 'campuslands-gt',
      companyEs: 'Campuslands GT · 2026 — En desarrollo',
      companyEn: 'Campuslands GT · 2026 — In progress',
      roleEs: 'Desarrollador Backend & Scrum Máster',
      roleEn: 'Backend Developer & Scrum Master',
      descEs:
        'Desarrollo backend y gestión ágil de Alba, plataforma de salud y adherencia farmacológica para adultos mayores, cuidadores y personal médico. Servicios en Firebase, recordatorios dinámicos, detección de caídas y vinculación de roles por código QR.',
      descEn:
        'Backend development and agile leadership for Alba, a health and medication adherence platform for older adults, caregivers, and medical staff. Firebase services, dynamic reminders, fall detection, and QR role pairing.',
      tags: ['Node.js', 'Firebase', 'QR Auth', 'Scrum']
    },
    {
      id: 'softplus',
      companyEs: 'SoftPlus · 2026 — En desarrollo',
      companyEn: 'SoftPlus · 2026 — In progress',
      roleEs: 'Desarrollador Backend — OMS',
      roleEn: 'Backend Developer — OMS',
      descEs:
        'OMS Backend (sistema de gestión de órdenes): diseño y normalización de base de datos, validaciones estrictas, manejo centralizado de errores, Redis, WebSocket en tiempo real, despliegue con Docker y pruebas a la medida de cada servicio.',
      descEn:
        'OMS Backend (Order Management System): custom API architecture, database normalization, strict input validation, centralized error handling, Redis, real-time WebSockets, Docker deployment, and tailored service testing.',
      tags: ['Node.js', 'Redis', 'WebSockets', 'Docker']
    }
  ],

  stackGroups: [
    {
      id: 'backend',
      titleEs: 'Backend & Lenguajes',
      titleEn: 'Backend & Languages',
      items: [
        { name: 'Node.js', mastery: 92 },
        { name: 'Express', mastery: 90 },
        { name: 'JavaScript', mastery: 92 },
        { name: 'Python', mastery: 85 },
        { name: 'TypeScript', mastery: 76 }
      ]
    },
    {
      id: 'databases',
      titleEs: 'Bases de Datos & Búsqueda Vectorial',
      titleEn: 'Databases & Vector Search',
      items: [
        { name: 'PostgreSQL', mastery: 90 },
        { name: 'PL/pgSQL', mastery: 86 },
        { name: 'MySQL', mastery: 90 },
        { name: 'Qdrant', mastery: 84 },
        { name: 'MongoDB', mastery: 78 }
      ]
    },
    {
      id: 'devops-sec',
      titleEs: 'DevOps, Seguridad & Calidad',
      titleEn: 'DevOps, Security & QA',
      items: [
        { name: 'Docker', mastery: 88 },
        { name: 'JWT & Security', mastery: 86 },
        { name: 'Git', mastery: 90 },
        { name: 'GitHub', mastery: 90 },
        { name: 'Bruno', mastery: 85 },
        { name: 'Postman', mastery: 88 }
      ]
    },
    {
      id: 'ai-front',
      titleEs: 'IA Aplicada, Automatización & Frontend',
      titleEn: 'Applied AI, Automation & Frontend',
      items: [
        { name: 'n8n', mastery: 86 },
        { name: 'Gemini API', mastery: 85 },
        { name: 'Prompt Engineering', mastery: 90 },
        { name: 'HTML5', mastery: 92 },
        { name: 'CSS3', mastery: 88 },
        { name: 'C++', mastery: 70 }
      ]
    }
  ],

  projects: [
    {
      id: 'qtrail',
      featured: true,
      badge: 'RAG & Vector Search',
      categories: ['backend', 'databases', 'ai'],
      titleEs: 'QTrail — Notas con Búsqueda Semántica Híbrida',
      titleEn: 'QTrail — Semantic Hybrid Search Notes',
      summaryEs:
        'API REST por capas en Express 5 conectada a Qdrant y embeddings gemini-embedding-001 (@google/genai) con filtrado híbrido por payload.',
      summaryEn:
        'Layered Express 5 REST API powered by Qdrant vector storage and gemini-embedding-001 (@google/genai) embeddings with hybrid payload filtering.',
      architectureEs:
        'Separación estricta routes -> controllers -> services -> repositories con manejo centralizado de errores y búsqueda semántica indexada.',
      architectureEn:
        'Strict layered architecture (routes -> controllers -> services -> repositories) with centralized error handling and indexed semantic search.',
      tags: ['Node.js', 'Express 5', 'Qdrant', 'Gemini API'],
      image: 'assets/img/projects/qtrail.svg',
      repoUrl: 'https://github.com/Anderson-Oloroso/qtrail',
      syncPercent: 100
    },
    {
      id: 'minerva-backend',
      featured: true,
      badge: 'Backend & Docker',
      categories: ['backend', 'databases', 'devops'],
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
      image: 'assets/img/projects/minerva-lib.svg',
      repoUrl: 'https://github.com/Anderson-Oloroso/minerva-backend',
      syncPercent: 100
    },
    {
      id: 'tessa',
      featured: false,
      badge: 'AI Agent & RAG',
      categories: ['ai', 'databases'],
      titleEs: 'Tessa — Asistente Virtual RAG para Tech Solutions',
      titleEn: 'Tessa — RAG Virtual Assistant for Tech Solutions',
      summaryEs:
        'Chatbot empresarial en n8n con rol inalterable, recuperación semántica en Qdrant, Google Gemini y memoria conversacional en MongoDB.',
      summaryEn:
        'Enterprise n8n chatbot enforcing an immutable system role, Qdrant semantic retrieval, Google Gemini LLM, and MongoDB conversation memory.',
      architectureEs:
        'Pipeline RAG con fundamentación estricta sobre catálogo y reglas de negocio en Qdrant para evitar alucinaciones fuera de contexto.',
      architectureEn:
        'Grounded RAG pipeline retrieving verified product and policy context from Qdrant to prevent out-of-domain hallucinations.',
      tags: ['n8n', 'Qdrant', 'Gemini', 'MongoDB'],
      image: 'assets/img/projects/tessa.svg',
      repoUrl: 'https://github.com/Anderson-Oloroso/tessa',
      syncPercent: 100
    },
    {
      id: 'lueurfle-n8n-rag',
      featured: false,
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
      image: 'assets/img/projects/lueurfle-rag.svg',
      repoUrl: 'https://github.com/Anderson-Oloroso/lueurfle-n8n-rag',
      syncPercent: 100
    },
    {
      id: 'master-pass',
      featured: false,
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
      image: 'assets/img/projects/master-pass.svg',
      repoUrl: 'https://github.com/Anderson-Oloroso/master-pass',
      syncPercent: 100
    },
    {
      id: 'node-express-core',
      featured: false,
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
      image: 'assets/img/projects/node-express-core.svg',
      repoUrl: 'https://github.com/Anderson-Oloroso/node-express-core',
      syncPercent: 100
    },
    {
      id: 'nexo-bot',
      featured: false,
      badge: 'AI Frontend ESM',
      categories: ['ai', 'backend'],
      titleEs: 'Nexo-Bot — Interfaz Modular para Google Gemini',
      titleEn: 'Nexo-Bot — Modular Google Gemini Client',
      summaryEs:
        'Cliente web ligero en Vanilla JS ES Modules conectado a la API REST de Google Gemini con renderizado Markdown sanitizado y esquema BYOK.',
      summaryEn:
        'Lightweight Vanilla JS ES Modules web client consuming the Google Gemini REST API with sanitized Markdown rendering and BYOK key safety.',
      architectureEs:
        'Cero credenciales en el repositorio: almacenamiento local de llave en navegador y módulos desacoplados sin frameworks pesados.',
      architectureEn:
        'Zero repository credentials: local browser key storage and clean modular ES6 components with zero runtime bloat.',
      tags: ['JavaScript', 'Gemini API', 'ESM', 'Security'],
      image: 'assets/img/projects/nexo-bot.svg',
      repoUrl: 'https://github.com/Anderson-Oloroso/nexo-bot',
      syncPercent: 100
    },
    {
      id: 'tech-zone',
      featured: false,
      badge: 'PostgreSQL',
      categories: ['databases'],
      titleEs: 'TechZone — Ingeniería Relacional en PostgreSQL',
      titleEn: 'TechZone — PostgreSQL Relational Engineering',
      summaryEs:
        'Modelo relacional normalizado para tienda tecnológica con separación estricta ddl/, dml/ (rutinas PL/pgSQL), dql/ e índices de consulta.',
      summaryEn:
        'Normalized relational schema for a tech store following strict ddl/, dml/ (PL/pgSQL stored routines), and dql/ analytical query separation.',
      architectureEs:
        'Diseñado bajo metodología Data First a partir de requerimientos y diagrama ER antes de escribir procedimientos almacenados.',
      architectureEn:
        'Built under a Data-First workflow starting from business requirements and ER modeling prior to stored procedures.',
      tags: ['PostgreSQL', 'PL/pgSQL', 'ER Model', 'SQL'],
      image: 'assets/img/projects/tech-zone.svg',
      repoUrl: 'https://github.com/Anderson-Oloroso/tech-zone',
      syncPercent: 100
    },
    {
      id: 'countries-rate-limit',
      featured: false,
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
      image: 'assets/img/projects/countries-rate-limit.svg',
      repoUrl: 'https://github.com/Anderson-Oloroso/countries-express-rate-limit',
      syncPercent: 100
    },
    {
      id: 'proyecto-tutorbot',
      featured: false,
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
      featured: false,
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
      image: 'assets/img/projects/hydra-gym.svg',
      repoUrl: 'https://github.com/Anderson-Oloroso/hydra-gym',
      syncPercent: 100
    },
    {
      id: 'inventario-tienda',
      featured: false,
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
      image: 'assets/img/projects/inventario-tienda.svg',
      repoUrl: 'https://github.com/Anderson-Oloroso/inventario-tienda',
      syncPercent: 100
    }
  ],

  hobbies: [
    {
      id: 'futsal',
      labelEs: 'Futsal',
      labelEn: 'Futsal',
      tagEs: 'Deporte & Sincronización',
      tagEn: 'Sport & Synchronization',
      storyEs: 'Espacios dinámicos, toma de decisiones rápida y trabajo en equipo.',
      storyEn: 'Dynamic spaces, fast decision-making, and teamwork.',
      image: 'assets/img/hobbies/futsal.jpg'
    },
    {
      id: 'codm',
      labelEs: 'Call of Duty: Mobile',
      labelEn: 'Call of Duty: Mobile',
      tagEs: 'Estrategia & Reflejos',
      tagEn: 'Strategy & Reflexes',
      storyEs: 'Coordinación táctica, reflejos bajo presión y visión de escuadra.',
      storyEn: 'Tactical coordination, reflexes under pressure, and squad vision.',
      image: 'assets/img/hobbies/codm.jpg'
    },
    {
      id: 'calisthenics',
      labelEs: 'Calistenia',
      labelEn: 'Calisthenics',
      tagEs: 'Disciplina & Control',
      tagEn: 'Discipline & Control',
      storyEs: 'Control corporal, constancia diaria y progresión técnica.',
      storyEn: 'Body control, daily consistency, and progressive skill mastery.',
      image: 'assets/img/hobbies/calisthenics.jpg'
    },
    {
      id: 'reading',
      labelEs: 'Lectura',
      labelEn: 'Reading',
      tagEs: 'Perspectiva & Profundidad',
      tagEn: 'Perspective & Depth',
      storyEs: 'Nuevas perspectivas, criterio técnico y aprendizaje continuo.',
      storyEn: 'New perspectives, technical rigor, and continuous learning.',
      image: 'assets/img/hobbies/reading.jpg'
    },
    {
      id: 'walking',
      labelEs: 'Caminar',
      labelEn: 'Walking',
      tagEs: 'Claridad & Enfoque',
      tagEn: 'Clarity & Focus',
      storyEs: 'Movimiento pausado para ordenar ideas complejas de arquitectura.',
      storyEn: 'Paced movement to untangle and structure complex architecture ideas.',
      image: 'assets/img/hobbies/walking.jpg'
    },
    {
      id: 'family',
      labelEs: 'Familia & Amigos',
      labelEn: 'Family & Friends',
      tagEs: 'Vínculos & Equilibrio',
      tagEn: 'Bonds & Balance',
      storyEs: 'El equilibrio real entre el desarrollo de software y las personas que importan.',
      storyEn: 'Real balance between software engineering and the people who matter.',
      image: 'assets/img/hobbies/family.jpg'
    },
    {
      id: 'nature',
      labelEs: 'Naturaleza',
      labelEn: 'Nature',
      tagEs: 'Calma & Observación',
      tagEn: 'Calm & Observation',
      storyEs: 'Desconexión consciente, calma y observación fuera de las pantallas.',
      storyEn: 'Intentional disconnection, calm, and observation away from screens.',
      image: 'assets/img/hobbies/nature.jpg'
    },
    {
      id: 'adventure',
      labelEs: 'Aventuras & Adrenalina',
      labelEn: 'Adrenaline Adventures',
      tagEs: 'Reto & Energía',
      tagEn: 'Challenge & Energy',
      storyEs: 'Superación de límites, energía y retos fuera de la zona cómoda.',
      storyEn: 'Pushing limits, high energy, and challenges outside the comfort zone.',
      image: 'assets/img/hobbies/adventure.jpg'
    }
  ]
};
