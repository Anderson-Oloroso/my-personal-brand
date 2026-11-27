/* ==========================================================================
   PROYECTOS — HOLOGRAPHIC TRIPTYCH COMMAND DECK, SECTOR MATRIX & MODAL
   ========================================================================== */

import { PORTFOLIO_DATA, renderTechIcon } from '../data/portfolio-data.js';
import { TRANSLATIONS } from '../data/i18n.js';

function escapeHtml(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function createBannerFallbackUri(title, badge) {
  const safeTitle = String(title).slice(0, 32).replace(/[<>&"']/g, '');
  const safeBadge = String(badge).slice(0, 22).replace(/[<>&"']/g, '');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#020307"/><stop offset="100%" stop-color="#131B2E"/></linearGradient></defs><rect width="640" height="360" fill="url(#g)"/><g stroke="#00F0FF" stroke-opacity="0.22" fill="none"><path d="M0 90h640M0 180h640M0 270h640M160 0v360M320 0v360M480 0v360"/></g><rect x="44" y="44" width="552" height="272" rx="8" fill="none" stroke="#8B2CF5" stroke-opacity="0.6" stroke-width="2"/><text x="72" y="138" fill="#00F0FF" font-family="monospace" font-size="18">${safeBadge}</text><text x="72" y="196" fill="#F8FAFC" font-family="sans-serif" font-weight="700" font-size="28">${safeTitle}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function renderProjectLogoBadge(project, title) {
  if (!project.logo) return '';
  return `
    <span class="project-logo-badge">
      <img src="${escapeHtml(project.logo)}" alt="${escapeHtml(title)} logo" loading="lazy" decoding="async">
    </span>
  `;
}

export function initProjectsShowcase(initialLang = 'es') {
  const sectionEl = document.getElementById('projects');
  const filtersEl = document.getElementById('project-filters');
  const stageEl = document.getElementById('triptych-stage');
  const prevSlotEl = document.getElementById('triptych-prev');
  const mainSlotEl = document.getElementById('triptych-main');
  const nextSlotEl = document.getElementById('triptych-next');
  const prevBtn = document.getElementById('triptych-prev-btn');
  const nextBtn = document.getElementById('triptych-next-btn');
  const matrixEl = document.getElementById('sector-matrix');

  const modalEl = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close');
  const modalSectorEl = document.getElementById('modal-sector');
  const modalTitleEl = document.getElementById('modal-title');
  const modalDescEl = document.getElementById('modal-desc');
  const modalArchEl = document.getElementById('modal-arch');
  const modalBannerEl = document.getElementById('modal-banner');
  const modalBannerWrapEl = modalBannerEl?.parentElement;
  const modalDiagramWrapEl = document.getElementById('modal-diagram-wrap');
  const modalStackEl = document.getElementById('modal-stack');
  const modalRepoEl = document.getElementById('modal-repo');

  if (!stageEl || !mainSlotEl || !matrixEl) return null;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let currentLang = initialLang === 'en' ? 'en' : 'es';
  let activeCategory = 'all';
  let activeIndex = 0;
  let activeModalProjectId = null;
  let lastFocusedEl = null;

  const CATEGORY_DEFS = [
    { id: 'all', key: 'projFilterAll' },
    { id: 'backend', key: 'projFilterBackend' },
    { id: 'databases', key: 'projFilterDatabases' },
    { id: 'ai', key: 'projFilterAi' },
    { id: 'security', key: 'projFilterSecurity' },
    { id: 'devops', key: 'projFilterDevops' }
  ];

  function getFilteredProjects() {
    if (activeCategory === 'all') return PORTFOLIO_DATA.projects;
    return PORTFOLIO_DATA.projects.filter((proj) => proj.categories.includes(activeCategory));
  }

  function renderFilters() {
    if (!filtersEl) return;
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.es;

    filtersEl.innerHTML = CATEGORY_DEFS.map((def) => {
      const isActive = def.id === activeCategory;
      return `
        <button
          type="button"
          class="hud-filter-btn${isActive ? ' is-active' : ''}"
          data-project-filter="${escapeHtml(def.id)}"
          aria-pressed="${isActive}"
        >
          ${escapeHtml(dict[def.key] || def.id)}
        </button>
      `;
    }).join('');
  }

  function bindImageFallback(container, project, title) {
    container.querySelectorAll('img[data-fallback-img]').forEach((img) => {
      img.addEventListener(
        'error',
        () => {
          img.src = createBannerFallbackUri(title, project.badge);
        },
        { once: true }
      );
    });
  }

  function renderSideCard(slotEl, project, direction) {
    if (!slotEl) return;
    if (!project) {
      slotEl.innerHTML = '';
      return;
    }

    const title = currentLang === 'en' ? project.titleEn : project.titleEs;
    const tags = project.tags.slice(0, 3).map((tag) => `<span class="hud-tag">${escapeHtml(tag)}</span>`).join('');

    slotEl.innerHTML = `
      <button
        type="button"
        class="hud-card triptych-side-card"
        data-triptych-nav="${direction}"
        aria-label="${escapeHtml(title)}"
      >
        <div class="triptych-side-banner">
          <img src="${escapeHtml(project.image)}" alt="${escapeHtml(title)}" data-fallback-img loading="lazy" decoding="async">
          ${renderProjectLogoBadge(project, title)}
        </div>
        <div class="triptych-side-body">
          <span class="project-badge">${escapeHtml(project.sectorCode)} · ${escapeHtml(project.badge)}</span>
          <h3 class="triptych-side-title">${escapeHtml(title)}</h3>
          <div class="tag-row">${tags}</div>
        </div>
      </button>
    `;
    bindImageFallback(slotEl, project, title);
  }

  function renderMainCard(project) {
    if (!project) {
      mainSlotEl.innerHTML = '';
      return;
    }

    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.es;
    const title = currentLang === 'en' ? project.titleEn : project.titleEs;
    const summary = currentLang === 'en' ? project.summaryEn : project.summaryEs;
    const tags = project.tags.map((tag) => `<span class="hud-tag">${escapeHtml(tag)}</span>`).join('');

    mainSlotEl.innerHTML = `
      <article class="hud-card project-card triptych-main-card">
        <div class="project-banner">
          <img src="${escapeHtml(project.image)}" alt="${escapeHtml(title)}" data-fallback-img decoding="async">
          ${renderProjectLogoBadge(project, title)}
          <span class="triptych-sector-pill font-mono">${escapeHtml(project.sectorCode)}</span>
        </div>
        <div class="project-body">
          <span class="project-badge">${escapeHtml(project.badge)}</span>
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
            <button
              type="button"
              class="hud-btn hud-btn--primary"
              data-inspect-project="${escapeHtml(project.id)}"
            >
              ${escapeHtml(dict.btnInspectProject)}
            </button>
            <a
              class="repo-link"
              href="${escapeHtml(project.repoUrl)}"
              target="_blank"
              rel="noopener noreferrer"
            >
              ${escapeHtml(dict.btnViewRepo)} ↗
            </a>
          </div>
        </div>
      </article>
    `;
    bindImageFallback(mainSlotEl, project, title);
  }

  function renderSectorMatrix(projects) {
    const count = projects.length;
    matrixEl.innerHTML = projects
      .map((project, idx) => {
        const isActive = idx === activeIndex;
        const title = currentLang === 'en' ? project.titleEn : project.titleEs;
        const shortTitle = title.split('—')[0].trim();

        return `
          <button
            type="button"
            class="sector-tile${isActive ? ' is-active' : ''}"
            data-sector-index="${idx}"
            aria-pressed="${isActive}"
            aria-label="${escapeHtml(project.sectorCode)}: ${escapeHtml(title)}"
          >
            <span class="sector-tile-code font-mono">${escapeHtml(project.sectorCode)}</span>
            <span class="sector-tile-name">${escapeHtml(shortTitle)}</span>
            <span class="sector-tile-badge font-mono">${escapeHtml(project.badge)}</span>
          </button>
        `;
      })
      .join('');

    matrixEl.dataset.count = String(count);
  }

  function renderTriptych() {
    const projects = getFilteredProjects();
    const total = projects.length;
    if (!total) return;

    activeIndex = ((activeIndex % total) + total) % total;
    const prevIdx = (activeIndex - 1 + total) % total;
    const nextIdx = (activeIndex + 1) % total;

    renderSideCard(prevSlotEl, total > 1 ? projects[prevIdx] : null, 'prev');
    renderMainCard(projects[activeIndex]);
    renderSideCard(nextSlotEl, total > 2 ? projects[nextIdx] : total > 1 ? projects[prevIdx] : null, 'next');
    renderSectorMatrix(projects);
  }

  function stepProject(delta) {
    const projects = getFilteredProjects();
    if (!projects.length) return;
    activeIndex = (activeIndex + delta + projects.length) % projects.length;
    renderTriptych();
    window.dispatchEvent(new CustomEvent('brand:sfx', { detail: { type: 'triptych', index: activeIndex } }));
  }

  function populateModal(project) {
    if (!modalEl || !project) return;
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.es;
    const title = currentLang === 'en' ? project.titleEn : project.titleEs;
    const desc = currentLang === 'en' ? project.summaryEn : project.summaryEs;
    const arch = currentLang === 'en' ? project.architectureEn : project.architectureEs;

    if (modalSectorEl) {
      modalSectorEl.textContent = `${project.sectorCode} // ${project.badge}`;
    }
    if (modalTitleEl) {
      modalTitleEl.textContent = title;
    }
    if (modalDescEl) {
      modalDescEl.textContent = desc;
    }
    if (modalArchEl) {
      modalArchEl.textContent = arch;
    }
    if (modalBannerEl) {
      modalBannerEl.src = project.image;
      modalBannerEl.alt = title;
      modalBannerEl.onerror = () => {
        modalBannerEl.onerror = null;
        modalBannerEl.src = createBannerFallbackUri(title, project.badge);
      };
    }

    if (modalBannerWrapEl) {
      modalBannerWrapEl.querySelectorAll('.project-logo-badge').forEach((el) => el.remove());
      if (project.logo) {
        modalBannerWrapEl.insertAdjacentHTML('beforeend', renderProjectLogoBadge(project, title));
      }
    }

    if (modalDiagramWrapEl) {
      if (project.diagram) {
        modalDiagramWrapEl.hidden = false;
        const imgEl = modalDiagramWrapEl.querySelector('img');
        if (imgEl) {
          imgEl.src = project.diagram;
          imgEl.alt = `${title} — ${dict.modalDiagramLabel}`;
        } else {
          modalDiagramWrapEl.innerHTML = `
            <span class="modal-section-label font-mono">${escapeHtml(dict.modalDiagramLabel)}</span>
            <img src="${escapeHtml(project.diagram)}" alt="${escapeHtml(title)}" loading="lazy">
          `;
        }
      } else {
        modalDiagramWrapEl.hidden = true;
      }
    }

    if (modalStackEl) {
      modalStackEl.innerHTML = project.tags
        .map(
          (tag) => `
          <span class="stack-chip">
            ${renderTechIcon(tag)}
            <span>${escapeHtml(tag)}</span>
          </span>
        `
        )
        .join('');
    }

    if (modalRepoEl) {
      modalRepoEl.href = project.repoUrl;
      modalRepoEl.textContent = `${dict.btnViewRepo} ↗`;
    }
  }

  function openModal(projectId) {
    if (!modalEl) return;
    const project = PORTFOLIO_DATA.projects.find((item) => item.id === projectId);
    if (!project) return;

    lastFocusedEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    activeModalProjectId = project.id;
    populateModal(project);

    modalEl.hidden = false;
    modalEl.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    window.dispatchEvent(new CustomEvent('brand:modalstate', { detail: { open: true } }));
    modalCloseBtn?.focus();
    window.dispatchEvent(new CustomEvent('brand:sfx', { detail: { type: 'modal-open', id: project.id } }));
  }

  function closeModal() {
    if (!modalEl || modalEl.hidden) return;
    modalEl.classList.remove('is-open');
    modalEl.hidden = true;
    document.body.style.overflow = '';
    window.dispatchEvent(new CustomEvent('brand:modalstate', { detail: { open: false } }));
    activeModalProjectId = null;
    if (lastFocusedEl) {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
    window.dispatchEvent(new CustomEvent('brand:sfx', { detail: { type: 'modal-close' } }));
  }

  if (!prefersReducedMotion) {
    let tiltCard = null;
    let tiltRect = null;
    let tiltRafId = 0;
    let tiltClientX = 0;
    let tiltClientY = 0;

    mainSlotEl.addEventListener('pointerenter', () => {
      tiltCard = mainSlotEl.querySelector('.triptych-main-card');
      tiltRect = mainSlotEl.getBoundingClientRect();
    }, { passive: true });

    mainSlotEl.addEventListener('pointermove', (event) => {
      tiltClientX = event.clientX;
      tiltClientY = event.clientY;
      if (!tiltRafId) {
        tiltRafId = window.requestAnimationFrame(() => {
          tiltRafId = 0;
          const card = tiltCard || mainSlotEl.querySelector('.triptych-main-card');
          if (!card || !card.isConnected) return;
          tiltCard = card;
          const rect = tiltRect || mainSlotEl.getBoundingClientRect();
          tiltRect = rect;
          const nx = (tiltClientX - rect.left) / Math.max(rect.width, 1) - 0.5;
          const ny = (tiltClientY - rect.top) / Math.max(rect.height, 1) - 0.5;
          const rotateY = (nx * 9).toFixed(2);
          const rotateX = (-ny * 7).toFixed(2);
          card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        });
      }
    }, { passive: true });

    mainSlotEl.addEventListener('pointerleave', () => {
      if (tiltRafId) {
        window.cancelAnimationFrame(tiltRafId);
        tiltRafId = 0;
      }
      const card = tiltCard || mainSlotEl.querySelector('.triptych-main-card');
      if (card) {
        card.style.transform = '';
      }
      tiltCard = null;
      tiltRect = null;
    }, { passive: true });
  }

  filtersEl?.addEventListener('click', (event) => {
    const btn = event.target instanceof Element ? event.target.closest('[data-project-filter]') : null;
    if (!btn) return;
    const nextCat = btn.getAttribute('data-project-filter') || 'all';
    if (nextCat === activeCategory) return;
    activeCategory = nextCat;
    activeIndex = 0;
    renderFilters();
    renderTriptych();
    window.dispatchEvent(new CustomEvent('brand:sfx', { detail: { type: 'filter', filter: activeCategory } }));
  });

  stageEl.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    const inspectBtn = target.closest('[data-inspect-project]');
    if (inspectBtn) {
      openModal(inspectBtn.getAttribute('data-inspect-project'));
      return;
    }

    const navBtn = target.closest('[data-triptych-nav]');
    if (navBtn) {
      const dir = navBtn.getAttribute('data-triptych-nav');
      stepProject(dir === 'prev' ? -1 : 1);
    }
  });

  prevBtn?.addEventListener('click', () => stepProject(-1));
  nextBtn?.addEventListener('click', () => stepProject(1));

  matrixEl.addEventListener('click', (event) => {
    const tile = event.target instanceof Element ? event.target.closest('[data-sector-index]') : null;
    if (!tile) return;
    const idx = Number.parseInt(tile.getAttribute('data-sector-index') || '0', 10);
    if (!Number.isFinite(idx)) return;
    activeIndex = idx;
    renderTriptych();
    window.dispatchEvent(new CustomEvent('brand:sfx', { detail: { type: 'triptych', index: activeIndex } }));
  });

  sectionEl?.addEventListener('keydown', (event) => {
    if (modalEl && !modalEl.hidden) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      stepProject(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      stepProject(1);
    }
  });

  modalCloseBtn?.addEventListener('click', closeModal);
  modalEl?.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (event.target === modalEl || target?.hasAttribute('data-modal-close')) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modalEl && !modalEl.hidden) {
      closeModal();
    }
  });

  function renderAll(lang = currentLang) {
    currentLang = lang === 'en' ? 'en' : 'es';
    renderFilters();
    renderTriptych();
    if (activeModalProjectId) {
      const proj = PORTFOLIO_DATA.projects.find((item) => item.id === activeModalProjectId);
      if (proj) populateModal(proj);
    }
  }

  renderAll(currentLang);

  return {
    render(lang) {
      renderAll(lang);
    }
  };
}
