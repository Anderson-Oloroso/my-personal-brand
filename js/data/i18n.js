/* ==========================================================================
   INTERNACIONALIZACIÓN BILINGÜE (ES / EN) — PERSISTENCIA LOCALSTORAGE
   ========================================================================== */

import { PORTFOLIO_DATA } from './portfolio-data.js';

const STORAGE_KEY = 'mpb_lang_code';

export const TRANSLATIONS = {
  es: {
    skipToMain: 'Saltar al contenido principal',
    navHero: 'Inicio',
    navExperience: 'Experiencia',
    navStack: 'Ecosistema',
    navProjects: 'Proyectos',
    navLife: 'Vida',
    navContact: 'Contacto',
    heroStatus: 'DISPONIBLE // BACKEND · DEVOPS · CIBERSEGURIDAD',
    heroRole: PORTFOLIO_DATA.profile.roleEs,
    heroSummary: PORTFOLIO_DATA.profile.summaryEs,
    btnExploreProjects: 'Explorar Proyectos',
    btnDownloadCv: 'Descargar CV',
    statReposLabel: 'Repos GitHub',
    statFocusLabel: 'Inglés Técnico',
    statModeLabel: 'Canvas Loop',
    pillar1Title: 'APIs REST & Capas ESM',
    pillar1Desc: 'Arquitecturas modulares en Node.js y Express con validación de frontera, JWT y manejo centralizado de errores.',
    pillar2Title: 'Datos SQL & Vectoriales',
    pillar2Desc: 'Modelado relacional normalizado en PostgreSQL / MySQL y recuperación semántica híbrida con Qdrant.',
    pillar3Title: 'Docker, n8n & Seguridad',
    pillar3Desc: 'Stacks reproducibles con Docker Compose, automatización n8n y protección defensiva contra abusos.',
    expDivider: '// PORTAL 01 · TRAYECTORIA OPERATIVA',
    expTitle: 'Experiencia Laboral',
    expDesc: 'Participación activa en desarrollo backend, arquitectura de datos en tiempo real y coordinación ágil.',
    stackDivider: '// PORTAL 02 · ECOSISTEMA TECNOLÓGICO',
    stackTitle: 'Stack & Dominio Técnico',
    stackDesc: 'Herramientas consolidadas en repositorios públicos, bases de datos, contenedores e IA aplicada.',
    projectsDivider: '// PORTAL 03 · REPOSITORIOS GITHUB',
    projectsTitle: 'Proyectos Destacados (12)',
    projectsDesc: 'Soluciones reales extraídas de mi GitHub: APIs REST, sistemas RAG, criptografía aplicada y bases de datos.',
    btnMoreGithub: 'Ver los 51 repositorios en GitHub',
    btnViewRepo: 'Ver Repositorio',
    syncLabel: 'ESTADO DE DESPLIEGUE',
    lifeDivider: '// PORTAL 04 · MÁS ALLÁ DEL CÓDIGO',
    lifeTitle: 'Mi Vida Fuera del Código',
    lifeDesc: 'Disciplina física, estrategia en equipo y espacios de claridad mental que sostienen mi ritmo técnico.',
    contactDivider: '// PORTAL 05 · CANALES DIRECTOS',
    contactTitle: 'Contacto & Colaboración',
    contactDesc: 'Abierto a posiciones Backend, Datos, DevOps o Ciberseguridad, y proyectos de ingeniería a medida.',
    contactEmailLabel: 'Correo Directo',
    contactCvLabel: 'Currículum Vitae',
    contactCvValue: 'Descargar PDF Actualizado',
    footerRole: 'Henrik Anderson Oloroso García · HTML5, CSS3 Dark-Only & Vanilla JS ESM'
  },
  en: {
    skipToMain: 'Skip to main content',
    navHero: 'Home',
    navExperience: 'Experience',
    navStack: 'Ecosystem',
    navProjects: 'Projects',
    navLife: 'Life',
    navContact: 'Contact',
    heroStatus: 'AVAILABLE // BACKEND · DEVOPS · CYBERSECURITY',
    heroRole: PORTFOLIO_DATA.profile.roleEn,
    heroSummary: PORTFOLIO_DATA.profile.summaryEn,
    btnExploreProjects: 'Explore Projects',
    btnDownloadCv: 'Download CV',
    statReposLabel: 'GitHub Repos',
    statFocusLabel: 'Technical English',
    statModeLabel: 'Canvas Loop',
    pillar1Title: 'REST APIs & ESM Layers',
    pillar1Desc: 'Modular Node.js and Express architectures with boundary validation, JWT auth, and centralized error handling.',
    pillar2Title: 'SQL & Vector Data',
    pillar2Desc: 'Normalized relational modeling in PostgreSQL / MySQL and hybrid semantic retrieval with Qdrant.',
    pillar3Title: 'Docker, n8n & Security',
    pillar3Desc: 'Reproducible Docker Compose stacks, n8n workflow automation, and defensive rate-limit protection.',
    expDivider: '// PORTAL 01 · FIELD EXPERIENCE',
    expTitle: 'Work Experience',
    expDesc: 'Hands-on backend engineering, real-time data architecture, and agile team leadership.',
    stackDivider: '// PORTAL 02 · TECH ECOSYSTEM',
    stackTitle: 'Stack & Technical Mastery',
    stackDesc: 'Core technologies proven across public repositories, relational databases, containers, and applied AI.',
    projectsDivider: '// PORTAL 03 · GITHUB REPOSITORIES',
    projectsTitle: 'Featured Projects (12)',
    projectsDesc: 'Real production and engineering solutions from GitHub: REST APIs, RAG pipelines, cryptography, and SQL.',
    btnMoreGithub: 'View all 51 repositories on GitHub',
    btnViewRepo: 'View Repository',
    syncLabel: 'BUILD COMPLETION',
    lifeDivider: '// PORTAL 04 · BEYOND THE CODE',
    lifeTitle: 'Life Outside Code',
    lifeDesc: 'Physical discipline, team strategy, and mental clarity routines that fuel consistent engineering.',
    contactDivider: '// PORTAL 05 · DIRECT CHANNELS',
    contactTitle: 'Contact & Collaboration',
    contactDesc: 'Open to Backend, Data, DevOps, or Cybersecurity roles and custom software engineering projects.',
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
