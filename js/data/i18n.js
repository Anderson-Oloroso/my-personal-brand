/* ==========================================================================
   INTERNACIONALIZACIÓN BILINGÜE (ES / EN) — PERSISTENCIA LOCALSTORAGE
   ========================================================================== */

import { PORTFOLIO_DATA } from './portfolio-data.js';

const STORAGE_KEY = 'mpb_lang_code';

export const TRANSLATIONS = {
  es: {
    skipToMain: 'Saltar al contenido principal',
    navHero: 'Inicio',
    navProfile: 'Perfil',
    navExperience: 'Experiencia',
    navStack: 'Ecosistema',
    navProjects: 'Proyectos',
    navLife: 'Vida',
    navContact: 'Contacto',
    sfxLabel: 'SFX',
    sfxOn: 'ON',
    sfxOff: 'OFF',

    heroStatus: 'DISPONIBLE // BACKEND · DEVOPS · CIBERSEGURIDAD',
    heroRole: PORTFOLIO_DATA.profile.roleEs,
    heroSummary: PORTFOLIO_DATA.profile.summaryEs,
    btnExploreProjects: 'Explorar Proyectos',
    btnDownloadCv: 'Descargar CV',
    holoTitle: 'NÚCLEO HOLOGRÁFICO // 3D WIREFRAME',
    holoSubtitle: 'ARRASTRA O DESPLAZA PARA ROTAR',
    pillar1Title: 'APIs REST & Capas ESM',
    pillar1Desc:
      'Arquitecturas modulares en Node.js y Express con validación de frontera, JWT y manejo centralizado de errores.',
    pillar2Title: 'Datos SQL & Vectoriales',
    pillar2Desc:
      'Modelado relacional normalizado en PostgreSQL / MySQL y recuperación semántica híbrida con Qdrant.',
    pillar3Title: 'Docker, n8n & Seguridad',
    pillar3Desc:
      'Stacks reproducibles con Docker Compose, automatización n8n y protección defensiva contra abusos.',

    profileDivider: '// PORTAL 01 · IDENTIDAD & TELEMETRÍA',
    profileTitle: 'Perfil de Ingeniería',
    profileDesc:
      'Trayectoria técnica orientada a sistemas backend confiables, bases de datos bien modeladas e IA fundamentada.',
    profileBio: PORTFOLIO_DATA.profile.bioEs,
    profileLocationLabel: 'Ubicación',
    profileLocationValue: PORTFOLIO_DATA.profile.locationEs,
    profileEnglishLabel: 'Inglés Técnico',
    profileReposLabel: 'Repositorios GitHub',
    dataflowLabel: 'FLUJO DE DATOS EN TIEMPO REAL',

    expDivider: '// PORTAL 02 · TRAYECTORIA OPERATIVA',
    expTitle: 'Experiencia Laboral',
    expDesc:
      'Participación activa en desarrollo backend, arquitectura de datos en tiempo real y coordinación ágil.',
    expInspectorLabel: 'INSPECTOR ISOMÉTRICO DE CAPAS',
    expSelectPrompt: 'Selecciona una experiencia para inspeccionar su arquitectura',

    stackDivider: '// PORTAL 03 · ECOSISTEMA TECNOLÓGICO',
    stackTitle: 'Stack & Jump Orbs',
    stackDesc:
      'Herramientas consolidadas en repositorios públicos, bases de datos, contenedores e IA aplicada.',
    stackFilterAll: 'Todos',
    stackFilterBackend: 'Backend',
    stackFilterData: 'Datos & Vector',
    stackFilterDevops: 'DevOps & IA',
    orbSelectHint: 'Pulsa un Jump Orb para inspeccionar telemetría técnica',
    orbMasteryLabel: 'DOMINIO',

    projectsDivider: '// PORTAL 04 · CUBIERTA DE MANDO HOLOGRÁFICA',
    projectsTitle: 'Proyectos Destacados (14)',
    projectsDesc:
      'Soluciones reales extraídas de mi GitHub: APIs REST, sistemas RAG, criptografía aplicada y bases de datos.',
    projFilterAll: 'Todos (14)',
    projFilterBackend: 'Backend',
    projFilterDatabases: 'Bases de Datos',
    projFilterAi: 'IA & RAG',
    projFilterSecurity: 'Seguridad',
    projFilterDevops: 'DevOps',
    btnPrevProject: 'Anterior',
    btnNextProject: 'Siguiente',
    btnInspectProject: 'Inspeccionar Arquitectura',
    btnViewRepo: 'Ver Repositorio',
    btnMoreGithub: 'Ver los 51 repositorios en GitHub',
    sectorMatrixLabel: 'MATRIZ DE SECTORES (14 REPOSITORIOS)',
    syncLabel: 'ESTADO DE DESPLIEGUE',
    modalArchLabel: 'ARQUITECTURA DEL SISTEMA',
    modalDiagramLabel: 'DIAGRAMA TÉCNICO DE ARQUITECTURA',
    modalStackLabel: 'STACK TECNOLÓGICO',
    modalCloseLabel: 'Cerrar',

    lifeDivider: '// PORTAL 05 · NÚCLEO ORBLYSS',
    lifeTitle: 'Mi Vida Fuera del Código',
    lifeDesc:
      'Disciplina física, estrategia en equipo y espacios de claridad mental que sostienen mi ritmo técnico.',
    orblyssCoreTitle: 'ORBLYSS',
    orblyssCoreSubtitle: 'BALANCE HUMANO',
    orblyssHint: 'Selecciona un satélite para sintonizar la escena',

    contactDivider: '// PORTAL 06 · CANALES DIRECTOS',
    contactTitle: 'Contacto & Colaboración',
    contactDesc:
      'Abierto a posiciones Backend, Datos, DevOps o Ciberseguridad, y proyectos de ingeniería a medida.',
    contactEmailLabel: 'Correo Directo',
    contactCvLabel: 'Currículum Vitae',
    contactCvValue: 'Descargar PDF Actualizado',
    footerRole: 'Henrik Anderson Oloroso García · HTML5, CSS3 Dark-Only & Vanilla JS ESM'
  },
  en: {
    skipToMain: 'Skip to main content',
    navHero: 'Home',
    navProfile: 'Profile',
    navExperience: 'Experience',
    navStack: 'Ecosystem',
    navProjects: 'Projects',
    navLife: 'Life',
    navContact: 'Contact',
    sfxLabel: 'SFX',
    sfxOn: 'ON',
    sfxOff: 'OFF',

    heroStatus: 'AVAILABLE // BACKEND · DEVOPS · CYBERSECURITY',
    heroRole: PORTFOLIO_DATA.profile.roleEn,
    heroSummary: PORTFOLIO_DATA.profile.summaryEn,
    btnExploreProjects: 'Explore Projects',
    btnDownloadCv: 'Download CV',
    holoTitle: 'HOLOGRAPHIC CORE // 3D WIREFRAME',
    holoSubtitle: 'DRAG OR SCROLL TO ROTATE',
    pillar1Title: 'REST APIs & ESM Layers',
    pillar1Desc:
      'Modular Node.js and Express architectures with boundary validation, JWT auth, and centralized error handling.',
    pillar2Title: 'SQL & Vector Data',
    pillar2Desc:
      'Normalized relational modeling in PostgreSQL / MySQL and hybrid semantic retrieval with Qdrant.',
    pillar3Title: 'Docker, n8n & Security',
    pillar3Desc:
      'Reproducible Docker Compose stacks, n8n workflow automation, and defensive rate-limit protection.',

    profileDivider: '// PORTAL 01 · IDENTITY & TELEMETRY',
    profileTitle: 'Engineering Profile',
    profileDesc:
      'Technical background focused on dependable backend systems, normalized databases, and grounded AI.',
    profileBio: PORTFOLIO_DATA.profile.bioEn,
    profileLocationLabel: 'Location',
    profileLocationValue: PORTFOLIO_DATA.profile.locationEn,
    profileEnglishLabel: 'Technical English',
    profileReposLabel: 'GitHub Repositories',
    dataflowLabel: 'REAL-TIME DATAFLOW WAVE',

    expDivider: '// PORTAL 02 · FIELD EXPERIENCE',
    expTitle: 'Work Experience',
    expDesc:
      'Hands-on backend engineering, real-time data architecture, and agile team leadership.',
    expInspectorLabel: 'ISOMETRIC LAYER INSPECTOR',
    expSelectPrompt: 'Select an experience role to inspect its layer stack',

    stackDivider: '// PORTAL 03 · TECH ECOSYSTEM',
    stackTitle: 'Stack & Jump Orbs',
    stackDesc:
      'Core technologies proven across public repositories, relational databases, containers, and applied AI.',
    stackFilterAll: 'All',
    stackFilterBackend: 'Backend',
    stackFilterData: 'Data & Vector',
    stackFilterDevops: 'DevOps & AI',
    orbSelectHint: 'Click any Jump Orb to inspect live technical telemetry',
    orbMasteryLabel: 'MASTERY',

    projectsDivider: '// PORTAL 04 · HOLOGRAPHIC COMMAND DECK',
    projectsTitle: 'Featured Projects (14)',
    projectsDesc:
      'Real engineering solutions from GitHub: REST APIs, RAG pipelines, applied cryptography, and SQL.',
    projFilterAll: 'All (14)',
    projFilterBackend: 'Backend',
    projFilterDatabases: 'Databases',
    projFilterAi: 'AI & RAG',
    projFilterSecurity: 'Security',
    projFilterDevops: 'DevOps',
    btnPrevProject: 'Previous',
    btnNextProject: 'Next',
    btnInspectProject: 'Inspect Architecture',
    btnViewRepo: 'View Repository',
    btnMoreGithub: 'View all 51 repositories on GitHub',
    sectorMatrixLabel: 'SECTOR MATRIX (14 REPOSITORIES)',
    syncLabel: 'BUILD COMPLETION',
    modalArchLabel: 'SYSTEM ARCHITECTURE',
    modalDiagramLabel: 'TECHNICAL ARCHITECTURE DIAGRAM',
    modalStackLabel: 'TECHNOLOGY STACK',
    modalCloseLabel: 'Close',

    lifeDivider: '// PORTAL 05 · ORBLYSS CORE',
    lifeTitle: 'Life Outside Code',
    lifeDesc:
      'Physical discipline, team strategy, and mental clarity routines that fuel consistent engineering.',
    orblyssCoreTitle: 'ORBLYSS',
    orblyssCoreSubtitle: 'HUMAN BALANCE',
    orblyssHint: 'Select a satellite to tune into the scene',

    contactDivider: '// PORTAL 06 · DIRECT CHANNELS',
    contactTitle: 'Contact & Collaboration',
    contactDesc:
      'Open to Backend, Data, DevOps, or Cybersecurity roles and custom software engineering projects.',
    contactEmailLabel: 'Direct Email',
    contactCvLabel: 'Resume / CV',
    contactCvValue: 'Download Updated PDF',
    footerRole: 'Henrik Anderson Oloroso García · HTML5, Dark-Only CSS3 & Vanilla JS ESM'
  }
};

export function getInitialLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'es') return saved;
  } catch {
    // Ignore storage read errors
  }
  return 'es';
}

export function applyLanguage(lang, selectEl = null) {
  const normalized = lang === 'en' ? 'en' : 'es';
  document.documentElement.setAttribute('lang', normalized);

  try {
    localStorage.setItem(STORAGE_KEY, normalized);
  } catch {
    // Ignore storage write errors
  }

  const dict = TRANSLATIONS[normalized];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
      el.textContent = dict[key];
    }
  });

  if (selectEl && selectEl.value !== normalized) {
    selectEl.value = normalized;
  }

  window.dispatchEvent(new CustomEvent('brand:langchange', { detail: { lang: normalized } }));
  return normalized;
}

export function initI18n(selectEl) {
  const current = applyLanguage(getInitialLanguage(), selectEl);
  if (selectEl) {
    selectEl.addEventListener('change', (event) => {
      const target = event.target;
      if (target instanceof HTMLSelectElement) {
        applyLanguage(target.value, selectEl);
      }
    });
  }
  return current;
}
