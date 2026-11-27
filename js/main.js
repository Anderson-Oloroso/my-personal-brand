/* ==========================================================================
   PUNTO DE ENTRADA ESM — ORQUESTADOR PRINCIPAL DE PORTALES & MÓDULOS
   ========================================================================== */

import { PORTFOLIO_DATA } from './data/portfolio-data.js';
import { initI18n } from './data/i18n.js';
import { initCanvasWorld } from './engine/canvas-world.js';
import { initPortalObserver } from './ui/portal-observer.js';
import { initJumpOrbs } from './ui/jump-orbs.js';
import { initProjectsShowcase } from './ui/projects-showcase.js';
import { initGithubChart } from './ui/github-chart.js';
import { initOrblyssLife } from './ui/orblyss-life.js';

function escapeHtml(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

async function loadOptionalEngine(modulePath) {
  try {
    return await import(modulePath);
  } catch {
    return null;
  }
}

function initExperienceSelector(initialLang = 'es') {
  const listEl = document.getElementById('experience-list');
  const badgeEl = document.getElementById('exp-status-badge');
  const m1LabelEl = document.getElementById('exp-m1-label');
  const m1ValEl = document.getElementById('exp-m1-val');
  const m2LabelEl = document.getElementById('exp-m2-label');
  const m2ValEl = document.getElementById('exp-m2-val');
  const detailCompanyEl = document.getElementById('exp-detail-company');
  const detailRoleEl = document.getElementById('exp-detail-role');
  const detailDescEl = document.getElementById('exp-detail-desc');
  const detailTagsEl = document.getElementById('exp-detail-tags');

  if (!listEl) return null;

  let currentLang = initialLang === 'en' ? 'en' : 'es';
  let activeExpId = PORTFOLIO_DATA.experience[0]?.id || null;

  function updateInspector(exp, emitEvents = false) {
    if (!exp) return;

    const badge = currentLang === 'en' ? exp.badgeEn : exp.badgeEs;
    const company = currentLang === 'en' ? exp.companyEn : exp.companyEs;
    const role = currentLang === 'en' ? exp.roleEn : exp.roleEs;
    const desc = currentLang === 'en' ? exp.descEn : exp.descEs;
    const m1Label = currentLang === 'en' ? exp.m1LabelEn : exp.m1LabelEs;
    const m2Label = currentLang === 'en' ? exp.m2LabelEn : exp.m2LabelEs;

    if (badgeEl) {
      badgeEl.textContent = badge;
      badgeEl.style.setProperty('--exp-accent', exp.color);
    }
    if (m1LabelEl) m1LabelEl.textContent = m1Label;
    if (m1ValEl) m1ValEl.textContent = exp.m1Val;
    if (m2LabelEl) m2LabelEl.textContent = m2Label;
    if (m2ValEl) m2ValEl.textContent = exp.m2Val;
    if (detailCompanyEl) detailCompanyEl.textContent = company;
    if (detailRoleEl) detailRoleEl.textContent = role;
    if (detailDescEl) detailDescEl.textContent = desc;
    if (detailTagsEl) {
      detailTagsEl.innerHTML = exp.tags.map((tag) => `<span class="hud-tag">${escapeHtml(tag)}</span>`).join('');
    }

    if (emitEvents) {
      window.dispatchEvent(
        new CustomEvent('brand:expselect', {
          detail: { id: exp.id, color: exp.color, layers: exp.layers }
        })
      );
      window.dispatchEvent(
        new CustomEvent('brand:sfx', {
          detail: { type: 'exp', id: exp.id }
        })
      );
    }
  }

  function renderList(lang = currentLang) {
    currentLang = lang === 'en' ? 'en' : 'es';

    listEl.innerHTML = PORTFOLIO_DATA.experience
      .map((exp) => {
        const isActive = exp.id === activeExpId;
        const company = currentLang === 'en' ? exp.companyEn : exp.companyEs;
        const role = currentLang === 'en' ? exp.roleEn : exp.roleEs;
        const badge = currentLang === 'en' ? exp.badgeEn : exp.badgeEs;
        const tags = exp.tags.map((tag) => `<span class="hud-tag">${escapeHtml(tag)}</span>`).join('');

        return `
          <button
            type="button"
            class="hud-card exp-selector-card${isActive ? ' is-active' : ''}"
            data-exp-id="${escapeHtml(exp.id)}"
            aria-pressed="${isActive}"
            style="--exp-accent: ${escapeHtml(exp.color)};"
          >
            <span class="exp-meta">${escapeHtml(company)}</span>
            <h3 class="exp-role">${escapeHtml(role)}</h3>
            <span class="project-badge">${escapeHtml(badge)}</span>
            <div class="tag-row">${tags}</div>
          </button>
        `;
      })
      .join('');

    const activeExp = PORTFOLIO_DATA.experience.find((item) => item.id === activeExpId) || PORTFOLIO_DATA.experience[0];
    updateInspector(activeExp, false);
  }

  listEl.addEventListener('click', (event) => {
    const card = event.target instanceof Element ? event.target.closest('[data-exp-id]') : null;
    if (!card) return;
    const nextId = card.getAttribute('data-exp-id');
    const exp = PORTFOLIO_DATA.experience.find((item) => item.id === nextId);
    if (!exp || exp.id === activeExpId) return;

    activeExpId = exp.id;
    listEl.querySelectorAll('[data-exp-id]').forEach((el) => {
      const match = el.getAttribute('data-exp-id') === activeExpId;
      el.classList.toggle('is-active', match);
      el.setAttribute('aria-pressed', String(match));
    });

    updateInspector(exp, true);
  });

  renderList(currentLang);

  const initialExp = PORTFOLIO_DATA.experience.find((item) => item.id === activeExpId);
  if (initialExp) {
    window.dispatchEvent(
      new CustomEvent('brand:expselect', {
        detail: { id: initialExp.id, color: initialExp.color, layers: initialExp.layers }
      })
    );
  }

  return {
    render(lang) {
      renderList(lang);
    }
  };
}

function initMobileNav() {
  const toggleBtn = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  if (!toggleBtn || !navLinks) return;

  function closeDrawer() {
    navLinks.classList.remove('is-open');
    toggleBtn.setAttribute('aria-expanded', 'false');
  }

  toggleBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navLinks.classList.contains('is-open')) {
      closeDrawer();
      toggleBtn.focus();
    }
  });
}

async function bootstrap() {
  const langSelect = document.getElementById('lang-select');
  const initialLang = initI18n(langSelect);

  initCanvasWorld(document.getElementById('cyber-canvas'));
  const portalObserver = initPortalObserver();
  const experienceController = initExperienceSelector(initialLang);
  const jumpOrbsController = initJumpOrbs(initialLang);
  const projectsController = initProjectsShowcase(initialLang);
  const githubChartController = initGithubChart(initialLang);
  const orblyssController = initOrblyssLife(initialLang);
  initMobileNav();

  const [audioMod, holoMod, waveMod, isoMod] = await Promise.all([
    loadOptionalEngine('./engine/audio-synth.js'),
    loadOptionalEngine('./engine/holo-core.js'),
    loadOptionalEngine('./engine/dataflow-wave.js'),
    loadOptionalEngine('./engine/iso-scanner.js')
  ]);

  const sfxToggle = document.getElementById('sfx-toggle');
  const sfxDot = document.getElementById('sfx-dot');
  const sfxLabel = document.getElementById('sfx-label');

  if (audioMod?.initAudioSynth) {
    audioMod.initAudioSynth(sfxToggle, sfxDot, sfxLabel);
  }
  if (holoMod?.initHoloCore) {
    holoMod.initHoloCore(document.getElementById('holo-core-canvas'), document.getElementById('poly-coords'));
  }
  if (waveMod?.initDataFlowWave) {
    waveMod.initDataFlowWave(document.getElementById('dataflow-canvas'));
  }
  if (isoMod?.initIsoScanner) {
    isoMod.initIsoScanner(document.getElementById('iso-scanner-canvas'));
    const defaultExp = PORTFOLIO_DATA.experience[0];
    if (defaultExp) {
      window.dispatchEvent(
        new CustomEvent('brand:expselect', {
          detail: { id: defaultExp.id, color: defaultExp.color, layers: defaultExp.layers }
        })
      );
    }
  }

  window.addEventListener('brand:langchange', (event) => {
    const nextLang = event.detail?.lang === 'en' ? 'en' : 'es';
    experienceController?.render(nextLang);
    jumpOrbsController?.render(nextLang);
    projectsController?.render(nextLang);
    githubChartController?.render(nextLang);
    orblyssController?.render(nextLang);
    portalObserver?.refreshReveals();
  });
}

bootstrap();
