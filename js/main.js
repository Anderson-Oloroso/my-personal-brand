/* ==========================================================================
   PUNTO DE ENTRADA ESM — FASE 1 (ARQUITECTURA BASE)
   ========================================================================== */

import { PORTFOLIO_DATA, renderTechIcon } from './data/portfolio-data.js';
import { initI18n, TRANSLATIONS } from './data/i18n.js';
import { initCanvasWorld } from './engine/canvas-world.js';

function escapeHtml(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function renderExperience(lang) {
  const container = document.getElementById('experience-grid');
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.experience
    .map((item) => {
      const company = lang === 'en' ? item.companyEn : item.companyEs;
      const role = lang === 'en' ? item.roleEn : item.roleEs;
      const desc = lang === 'en' ? item.descEn : item.descEs;
      const tags = item.tags.map((tag) => `<span class="hud-tag">${escapeHtml(tag)}</span>`).join('');

      return `
        <article class="hud-card">
          <span class="exp-meta">${escapeHtml(company)}</span>
          <h3 class="exp-role">${escapeHtml(role)}</h3>
          <p class="exp-desc">${escapeHtml(desc)}</p>
          <div class="tag-row">${tags}</div>
        </article>
      `;
    })
    .join('');
}

function renderStackPreview(lang) {
  const container = document.getElementById('stack-grid');
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.stackGroups
    .map((group) => {
      const title = lang === 'en' ? group.titleEn : group.titleEs;
      const chips = group.items
        .map(
          (tech) => `
          <span class="stack-chip" title="${escapeHtml(tech.name)} · ${tech.mastery}%">
            ${renderTechIcon(tech.name)}
            <span>${escapeHtml(tech.name)}</span>
          </span>
        `
        )
        .join('');

      return `
        <article class="hud-card">
          <h3 class="stack-group-title">${escapeHtml(title)}</h3>
          <div class="stack-items-list">${chips}</div>
        </article>
      `;
    })
    .join('');
}

function renderProjects(lang) {
  const container = document.getElementById('projects-bento');
  if (!container) return;

  const dict = TRANSLATIONS[lang] || TRANSLATIONS.es;

  container.innerHTML = PORTFOLIO_DATA.projects
    .map((project) => {
      const title = lang === 'en' ? project.titleEn : project.titleEs;
      const summary = lang === 'en' ? project.summaryEn : project.summaryEs;
      const featuredClass = project.featured ? ' project-card--featured' : '';
      const tags = project.tags.map((tag) => `<span class="hud-tag">${escapeHtml(tag)}</span>`).join('');

      return `
        <article class="hud-card project-card${featuredClass}">
          <div class="project-banner">
            <img src="${escapeHtml(project.image)}" alt="${escapeHtml(title)}" loading="lazy">
            <span class="project-badge">${escapeHtml(project.badge)}</span>
          </div>
          <div class="project-body">
            <h3 class="project-title">${escapeHtml(title)}</h3>
            <p class="project-summary">${escapeHtml(summary)}</p>
            <div class="tag-row">${tags}</div>
            <div class="sync-bar">
              <div class="sync-bar-meta">
                <span>${escapeHtml(dict.syncLabel)}</span>
                <strong>${project.syncPercent}%</strong>
              </div>
              <div class="sync-bar-track">
                <div class="sync-bar-fill" style="width: ${project.syncPercent}%"></div>
              </div>
            </div>
            <div class="project-footer">
              <a class="repo-link" href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer">
                ${escapeHtml(dict.btnViewRepo)} ↗
              </a>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderHobbies(lang) {
  const container = document.getElementById('hobbies-grid');
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.hobbies
    .map((hobby) => {
      const label = lang === 'en' ? hobby.labelEn : hobby.labelEs;
      const tag = lang === 'en' ? hobby.tagEn : hobby.tagEs;
      const story = lang === 'en' ? hobby.storyEn : hobby.storyEs;

      return `
        <article class="hud-card hobby-card">
          <div class="hobby-media">
            <img src="${escapeHtml(hobby.image)}" alt="${escapeHtml(label)}" loading="lazy">
          </div>
          <div class="hobby-body">
            <span class="hobby-tag">${escapeHtml(tag)}</span>
            <h3 class="hobby-title">${escapeHtml(label)}</h3>
            <p class="hobby-story">${escapeHtml(story)}</p>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderAllDynamicSections(lang) {
  renderExperience(lang);
  renderStackPreview(lang);
  renderProjects(lang);
  renderHobbies(lang);
}

function initMobileNav() {
  const toggleBtn = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  if (!toggleBtn || !navLinks) return;

  toggleBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

function bootstrap() {
  const langSelect = document.getElementById('lang-select');
  const initialLang = initI18n(langSelect);

  initCanvasWorld(document.getElementById('cyber-canvas'));
  renderAllDynamicSections(initialLang);
  initMobileNav();

  window.addEventListener('brand:langchange', (event) => {
    const nextLang = event.detail?.lang === 'en' ? 'en' : 'es';
    renderAllDynamicSections(nextLang);
  });
}

bootstrap();
