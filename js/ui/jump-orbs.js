/* ==========================================================================
   JUMP ORBS & MODAL DE INSPECCIÓN TÉCNICA — STACK & DOMINIO (PORTAL 03)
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

export function initJumpOrbs(initialLang = 'es') {
  const filtersEl = document.getElementById('stack-filters');
  const metersEl = document.getElementById('stack-meters');
  const gridEl = document.getElementById('stack-orbs-grid');

  const modalEl = document.getElementById('stack-modal');
  const modalCloseBtn = document.getElementById('stack-modal-close');
  const modalCatEl = document.getElementById('stack-modal-cat');
  const modalIndexEl = document.getElementById('stack-modal-index');
  const modalIconEl = document.getElementById('stack-modal-icon');
  const modalTitleEl = document.getElementById('stack-modal-title');
  const modalScoreEl = document.getElementById('stack-modal-score');
  const modalMeterFillEl = document.getElementById('stack-modal-meter-fill');
  const modalDescEl = document.getElementById('stack-modal-desc');
  const modalPrevBtn = document.getElementById('stack-modal-prev');
  const modalNextBtn = document.getElementById('stack-modal-next');

  if (!gridEl) return null;

  let currentLang = initialLang === 'en' ? 'en' : 'es';
  let activeFilter = 'all';
  let selectedOrbId = PORTFOLIO_DATA.stackItems[0]?.id || null;
  let isModalOpen = false;
  let lastFocusedEl = null;

  const FILTER_DEFS = [
    { id: 'all', key: 'stackFilterAll' },
    { id: 'backend', key: 'stackFilterBackend' },
    { id: 'data', key: 'stackFilterData' },
    { id: 'devops', key: 'stackFilterDevops' }
  ];

  function getFilteredItems() {
    if (activeFilter === 'all') return PORTFOLIO_DATA.stackItems;
    return PORTFOLIO_DATA.stackItems.filter((item) => item.category === activeFilter);
  }

  function renderMeters() {
    if (!metersEl) return;
    const radius = 38;
    const circumference = 2 * Math.PI * radius;

    metersEl.innerHTML = PORTFOLIO_DATA.stackMeters
      .map((meter) => {
        const label = currentLang === 'en' ? meter.labelEn : meter.labelEs;
        const dashOffset = circumference * (1 - meter.percent / 100);

        return `
          <article class="hud-card stack-meter-card" style="--meter-color: ${escapeHtml(meter.color)};">
            <div class="stack-meter-gauge">
              <svg class="stack-meter-svg" viewBox="0 0 96 96" aria-hidden="true">
                <circle class="stack-meter-track" cx="48" cy="48" r="${radius}" fill="none" stroke="rgba(148,163,184,0.16)" stroke-width="6"/>
                <circle
                  class="stack-meter-arc"
                  cx="48"
                  cy="48"
                  r="${radius}"
                  fill="none"
                  stroke="${escapeHtml(meter.color)}"
                  stroke-width="6"
                  stroke-linecap="round"
                  stroke-dasharray="${circumference.toFixed(2)}"
                  stroke-dashoffset="${dashOffset.toFixed(2)}"
                  transform="rotate(-90 48 48)"
                />
              </svg>
              <strong class="stack-meter-value">${meter.percent}%</strong>
            </div>
            <div class="stack-meter-meta">
              <span class="stack-meter-label">${escapeHtml(label)}</span>
              <span class="stack-meter-code font-mono">SYS // ${escapeHtml(meter.id.toUpperCase())}</span>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderFilters() {
    if (!filtersEl) return;
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.es;

    filtersEl.innerHTML = FILTER_DEFS.map((def) => {
      const isActive = def.id === activeFilter;
      return `
        <button
          type="button"
          class="hud-filter-btn${isActive ? ' is-active' : ''}"
          data-stack-filter="${escapeHtml(def.id)}"
          aria-pressed="${isActive}"
        >
          ${escapeHtml(dict[def.key] || def.id)}
        </button>
      `;
    }).join('');
  }

  function syncSelectedOrbUI() {
    gridEl.querySelectorAll('.jump-orb').forEach((el) => {
      const match = el.getAttribute('data-orb-id') === selectedOrbId;
      el.classList.toggle('is-selected', match);
      el.setAttribute('aria-pressed', String(match));
    });
  }

  function populateStackModal(item, items = getFilteredItems()) {
    if (!modalEl || !item) return;
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.es;
    const note = currentLang === 'en' ? item.noteEn : item.noteEs;
    const catLabels = {
      backend: dict.stackFilterBackend,
      data: dict.stackFilterData,
      devops: dict.stackFilterDevops
    };
    const itemIndex = Math.max(0, items.findIndex((entry) => entry.id === item.id));
    const idxText = `${String(itemIndex + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;

    modalEl.style.setProperty('--orb-color', item.color);
    if (modalCatEl) modalCatEl.textContent = catLabels[item.category] || item.category;
    if (modalIndexEl) modalIndexEl.textContent = idxText;
    if (modalIconEl) modalIconEl.innerHTML = renderTechIcon(item.name);
    if (modalTitleEl) modalTitleEl.textContent = item.name;
    if (modalScoreEl) modalScoreEl.textContent = `${dict.orbMasteryLabel} // ${item.mastery}%`;
    if (modalMeterFillEl) modalMeterFillEl.style.width = `${item.mastery}%`;
    if (modalDescEl) modalDescEl.textContent = note;
    if (modalPrevBtn) modalPrevBtn.textContent = `← ${dict.lifeModalPrev}`;
    if (modalNextBtn) modalNextBtn.textContent = `${dict.lifeModalNext} →`;
    if (modalCloseBtn) modalCloseBtn.textContent = dict.modalCloseLabel;
  }

  function openStackModal(orbId) {
    if (!modalEl) return;
    const items = getFilteredItems();
    const item = items.find((entry) => entry.id === orbId)
      || PORTFOLIO_DATA.stackItems.find((entry) => entry.id === orbId);
    if (!item) return;

    selectedOrbId = item.id;
    syncSelectedOrbUI();
    populateStackModal(item, items);

    lastFocusedEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    isModalOpen = true;
    modalEl.hidden = false;
    modalEl.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    window.dispatchEvent(new CustomEvent('brand:modalstate', { detail: { open: true } }));
    modalCloseBtn?.focus();
  }

  function closeStackModal() {
    if (!modalEl || !isModalOpen) return;
    isModalOpen = false;
    modalEl.classList.remove('is-open');
    modalEl.hidden = true;
    document.body.style.overflow = '';
    window.dispatchEvent(new CustomEvent('brand:modalstate', { detail: { open: false } }));
    if (lastFocusedEl) {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
    window.dispatchEvent(new CustomEvent('brand:sfx', { detail: { type: 'modal-close' } }));
  }

  function stepStackModal(delta) {
    const items = getFilteredItems();
    if (!items.length) return;
    const currentIndex = Math.max(0, items.findIndex((entry) => entry.id === selectedOrbId));
    const nextIndex = (currentIndex + delta + items.length) % items.length;
    const nextItem = items[nextIndex];
    if (!nextItem) return;

    selectedOrbId = nextItem.id;
    syncSelectedOrbUI();
    populateStackModal(nextItem, items);
    window.dispatchEvent(new CustomEvent('brand:sfx', { detail: { type: 'orb', id: nextItem.id } }));
  }

  function triggerShockwave(btnEl) {
    if (!btnEl) return;
    btnEl.classList.remove('is-pulsing');
    window.requestAnimationFrame(() => {
      btnEl.classList.add('is-pulsing');
    });
  }

  function renderOrbs() {
    const items = getFilteredItems();
    if (!items.some((item) => item.id === selectedOrbId)) {
      selectedOrbId = items[0]?.id || null;
    }

    gridEl.innerHTML = items
      .map((item) => {
        const isSelected = item.id === selectedOrbId;
        return `
          <button
            type="button"
            class="jump-orb${isSelected ? ' is-selected' : ''}"
            data-orb-id="${escapeHtml(item.id)}"
            aria-pressed="${isSelected}"
            style="--orb-color: ${escapeHtml(item.color)};"
          >
            <span class="jump-orb-shockwave" aria-hidden="true"></span>
            <span class="jump-orb-rings" aria-hidden="true">
              <svg class="jump-orb-svg" viewBox="0 0 120 120">
                <circle class="orb-ring-outer" cx="60" cy="60" r="54" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="10 6"/>
                <circle class="orb-ring-inner" cx="60" cy="60" r="44" fill="none" stroke="currentColor" stroke-width="1.1" stroke-dasharray="4 8"/>
              </svg>
            </span>
            <span class="jump-orb-core">
              <span class="jump-orb-icon">${renderTechIcon(item.name)}</span>
              <span class="jump-orb-name">${escapeHtml(item.name)}</span>
              <span class="jump-orb-pct font-mono">${item.mastery}%</span>
            </span>
          </button>
        `;
      })
      .join('');

    if (isModalOpen) {
      const activeItem = items.find((item) => item.id === selectedOrbId) || items[0] || null;
      if (activeItem) populateStackModal(activeItem, items);
    }
  }

  function renderAll(lang = currentLang) {
    currentLang = lang === 'en' ? 'en' : 'es';
    renderMeters();
    renderFilters();
    renderOrbs();
  }

  filtersEl?.addEventListener('click', (event) => {
    const btn = event.target instanceof Element ? event.target.closest('[data-stack-filter]') : null;
    if (!btn) return;
    const nextFilter = btn.getAttribute('data-stack-filter') || 'all';
    if (nextFilter === activeFilter) return;
    activeFilter = nextFilter;
    renderFilters();
    renderOrbs();
    window.dispatchEvent(new CustomEvent('brand:sfx', { detail: { type: 'filter', filter: activeFilter } }));
  });

  gridEl.addEventListener('click', (event) => {
    const orbBtn = event.target instanceof Element ? event.target.closest('[data-orb-id]') : null;
    if (!orbBtn) return;
    const orbId = orbBtn.getAttribute('data-orb-id');
    if (!orbId) return;

    triggerShockwave(orbBtn);
    openStackModal(orbId);
    window.dispatchEvent(new CustomEvent('brand:sfx', { detail: { type: 'orb', id: orbId } }));
  });

  gridEl.addEventListener('pointerenter', (event) => {
    const orbBtn = event.target instanceof Element ? event.target.closest('.jump-orb') : null;
    if (orbBtn) {
      triggerShockwave(orbBtn);
    }
  }, true);

  modalCloseBtn?.addEventListener('click', closeStackModal);
  modalPrevBtn?.addEventListener('click', () => stepStackModal(-1));
  modalNextBtn?.addEventListener('click', () => stepStackModal(1));

  modalEl?.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (event.target === modalEl || target?.hasAttribute('data-stack-modal-close')) {
      closeStackModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (!isModalOpen) return;
    if (event.key === 'Escape') {
      closeStackModal();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      stepStackModal(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      stepStackModal(1);
    }
  });

  renderAll(currentLang);

  return {
    render(lang) {
      renderAll(lang);
    }
  };
}
