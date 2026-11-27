/* ==========================================================================
   JUMP ORBS & CIRCULAR METERING — STACK & DOMINIO TÉCNICO (PORTAL 03)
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
  const readoutEl = document.getElementById('orb-telemetry-readout');

  if (!gridEl) return null;

  let currentLang = initialLang === 'en' ? 'en' : 'es';
  let activeFilter = 'all';
  let selectedOrbId = PORTFOLIO_DATA.stackItems[0]?.id || null;

  const FILTER_DEFS = [
    { id: 'all', key: 'stackFilterAll' },
    { id: 'backend', key: 'stackFilterBackend' },
    { id: 'data', key: 'stackFilterData' },
    { id: 'devops', key: 'stackFilterDevops' }
  ];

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

  function updateReadout(item) {
    if (!readoutEl) return;
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.es;

    if (!item) {
      readoutEl.innerHTML = `<span class="font-mono">${escapeHtml(dict.orbSelectHint)}</span>`;
      return;
    }

    const note = currentLang === 'en' ? item.noteEn : item.noteEs;
    const catLabels = {
      backend: dict.stackFilterBackend,
      data: dict.stackFilterData,
      devops: dict.stackFilterDevops
    };

    readoutEl.innerHTML = `
      <div class="orb-readout-inner" style="--orb-color: ${escapeHtml(item.color)};">
        <div class="orb-readout-head">
          <span class="orb-readout-icon">${renderTechIcon(item.name)}</span>
          <div>
            <strong class="orb-readout-title">${escapeHtml(item.name)}</strong>
            <span class="orb-readout-cat font-mono">${escapeHtml(catLabels[item.category] || item.category)}</span>
          </div>
          <span class="orb-readout-score font-mono">${escapeHtml(dict.orbMasteryLabel)} // ${item.mastery}%</span>
        </div>
        <p class="orb-readout-note">${escapeHtml(note)}</p>
      </div>
    `;
  }

  function getFilteredItems() {
    if (activeFilter === 'all') return PORTFOLIO_DATA.stackItems;
    return PORTFOLIO_DATA.stackItems.filter((item) => item.category === activeFilter);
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

    const activeItem = items.find((item) => item.id === selectedOrbId) || items[0] || null;
    updateReadout(activeItem);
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
    const item = PORTFOLIO_DATA.stackItems.find((entry) => entry.id === orbId);
    if (!item) return;

    selectedOrbId = item.id;
    gridEl.querySelectorAll('.jump-orb').forEach((el) => {
      const match = el.getAttribute('data-orb-id') === selectedOrbId;
      el.classList.toggle('is-selected', match);
      el.setAttribute('aria-pressed', String(match));
    });

    triggerShockwave(orbBtn);
    updateReadout(item);
    window.dispatchEvent(new CustomEvent('brand:sfx', { detail: { type: 'orb', id: item.id } }));
  });

  gridEl.addEventListener('pointerenter', (event) => {
    const orbBtn = event.target instanceof Element ? event.target.closest('.jump-orb') : null;
    if (orbBtn) {
      triggerShockwave(orbBtn);
    }
  }, true);

  renderAll(currentLang);

  return {
    render(lang) {
      renderAll(lang);
    }
  };
}
