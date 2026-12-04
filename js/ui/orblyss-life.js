/* ==========================================================================
   NÚCLEO ORBLYSS — ÓRBITA ROTATORIA, TOOLTIP EN HOVER Y MODAL FOTOGRÁFICO
   ========================================================================== */

import { PORTFOLIO_DATA } from '../data/portfolio-data.js';
import { TRANSLATIONS } from '../data/i18n.js';

function escapeHtml(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function polarToCartesian(cx, cy, radius, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(rad),
    y: cy + radius * Math.sin(rad)
  };
}

function describeArc(cx, cy, radius, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, radius, endAngle);
  const end = polarToCartesian(cx, cy, radius, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${radius} ${radius} 0 ${largeArc} 0 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

export function initOrblyssLife(initialLang = 'es') {
  const ringEl = document.getElementById('orblyss-ring');
  const modalEl = document.getElementById('life-modal');
  const modalCloseBtn = document.getElementById('life-modal-close');
  const modalImgEl = document.getElementById('life-modal-img');
  const modalTagEl = document.getElementById('life-modal-tag');
  const modalTitleEl = document.getElementById('life-modal-title');
  const modalDescEl = document.getElementById('life-modal-desc');
  const modalIndexEl = document.getElementById('life-modal-index');
  const modalPrevBtn = document.getElementById('life-modal-prev');
  const modalNextBtn = document.getElementById('life-modal-next');

  if (!ringEl) return null;

  const hobbies = PORTFOLIO_DATA.hobbies;
  let currentLang = initialLang === 'en' ? 'en' : 'es';
  let activeIndex = 0;
  let isModalOpen = false;
  let lastFocusedEl = null;

  function syncCoreDisplay() {
    const hobby = hobbies[activeIndex];
    if (!hobby) return;
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.es;
    const total = hobbies.length;
    const label = currentLang === 'en' ? hobby.labelEn : hobby.labelEs;

    const coreEl = document.getElementById('orblyss-core');
    if (coreEl) {
      coreEl.style.setProperty('--core-color', hobby.color);
      const glyphEl = coreEl.querySelector('.orblyss-core-glyph');
      const indexEl = coreEl.querySelector('.orblyss-core-index');
      const labelEl = coreEl.querySelector('.orblyss-core-label');
      const subEl = coreEl.querySelector('.orblyss-core-sub');
      if (glyphEl) glyphEl.innerHTML = hobby.glyphSvg;
      if (indexEl) indexEl.textContent = `0${activeIndex + 1} / 0${total}`;
      if (labelEl) labelEl.textContent = label;
      if (subEl) subEl.textContent = dict.orblyssCoreTitle;
    }

    const svgRadius = 152;
    const step = 360 / total;
    const tetherEnd = polarToCartesian(200, 200, svgRadius, activeIndex * step);
    const tetherGlowEl = document.getElementById('orblyss-tether-glow');
    const tetherEl = document.getElementById('orblyss-tether');
    const tetherDotEl = document.getElementById('orblyss-tether-dot');
    if (tetherGlowEl) {
      tetherGlowEl.setAttribute('x2', tetherEnd.x.toFixed(2));
      tetherGlowEl.setAttribute('y2', tetherEnd.y.toFixed(2));
      tetherGlowEl.setAttribute('stroke', hobby.color);
    }
    if (tetherEl) {
      tetherEl.setAttribute('x2', tetherEnd.x.toFixed(2));
      tetherEl.setAttribute('y2', tetherEnd.y.toFixed(2));
      tetherEl.setAttribute('stroke', hobby.color);
    }
    if (tetherDotEl) {
      tetherDotEl.setAttribute('cx', tetherEnd.x.toFixed(2));
      tetherDotEl.setAttribute('cy', tetherEnd.y.toFixed(2));
      tetherDotEl.setAttribute('fill', hobby.color);
    }

    ringEl.querySelectorAll('.orb-satellite').forEach((btn, idx) => {
      const match = idx === activeIndex;
      btn.classList.toggle('is-active', match);
      btn.setAttribute('aria-pressed', String(match));
    });

    ringEl.querySelectorAll('.orblyss-arc').forEach((arc, idx) => {
      const match = idx === activeIndex;
      arc.setAttribute('stroke-width', match ? '7' : '4');
      arc.setAttribute('stroke-opacity', match ? '0.96' : '0.36');
    });
  }

  function renderRing() {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.es;
    const total = hobbies.length;
    const step = 360 / total;
    const gap = 8;
    const svgRadius = 152;
    const activeHobby = hobbies[activeIndex];
    const tetherEnd = polarToCartesian(200, 200, svgRadius, activeIndex * step);

    const arcsMarkup = hobbies
      .map((hobby, idx) => {
        const start = idx * step - step * 0.5 + gap * 0.5;
        const end = idx * step + step * 0.5 - gap * 0.5;
        const isActive = idx === activeIndex;
        return `
          <path
            class="orblyss-arc"
            d="${describeArc(200, 200, svgRadius, start, end)}"
            fill="none"
            stroke="${escapeHtml(hobby.color)}"
            stroke-width="${isActive ? 7 : 4}"
            stroke-linecap="round"
            stroke-opacity="${isActive ? '0.96' : '0.36'}"
          />
        `;
      })
      .join('');

    const satellitesMarkup = hobbies
      .map((hobby, idx) => {
        const angle = idx * step;
        const rad = ((angle - 90) * Math.PI) / 180;
        const pctX = 50 + 38 * Math.cos(rad);
        const pctY = 50 + 38 * Math.sin(rad);
        const label = currentLang === 'en' ? hobby.labelEn : hobby.labelEs;
        const isActive = idx === activeIndex;

        return `
          <button
            type="button"
            class="orb-satellite${isActive ? ' is-active' : ''}"
            data-hobby-index="${idx}"
            aria-pressed="${isActive}"
            aria-label="${escapeHtml(label)}"
            style="left: ${pctX.toFixed(2)}%; top: ${pctY.toFixed(2)}%; --sat-color: ${escapeHtml(hobby.color)};"
          >
            <span class="orb-satellite-inner">
              <span class="orb-satellite-glyph">${hobby.glyphSvg}</span>
              <span class="orb-tooltip font-mono" role="tooltip">${escapeHtml(label)}</span>
            </span>
          </button>
        `;
      })
      .join('');

    const activeLabel = currentLang === 'en' ? activeHobby.labelEn : activeHobby.labelEs;

    ringEl.innerHTML = `
      <div class="orblyss-orbit-track">
        <svg class="orblyss-svg" viewBox="0 0 400 400" aria-hidden="true">
          <circle cx="200" cy="200" r="152" fill="none" stroke="rgba(148,163,184,0.16)" stroke-width="1"/>
          <circle cx="200" cy="200" r="106" fill="none" stroke="rgba(148,163,184,0.14)" stroke-dasharray="4 6" stroke-width="1"/>
          ${arcsMarkup}
          <line
            id="orblyss-tether-glow"
            class="orblyss-tether"
            x1="200"
            y1="200"
            x2="${tetherEnd.x.toFixed(2)}"
            y2="${tetherEnd.y.toFixed(2)}"
            stroke="${escapeHtml(activeHobby.color)}"
            stroke-width="6"
            stroke-opacity="0.28"
            stroke-linecap="round"
          />
          <line
            id="orblyss-tether"
            class="orblyss-tether"
            x1="200"
            y1="200"
            x2="${tetherEnd.x.toFixed(2)}"
            y2="${tetherEnd.y.toFixed(2)}"
            stroke="${escapeHtml(activeHobby.color)}"
            stroke-width="2.4"
            stroke-linecap="round"
          />
          <circle id="orblyss-tether-dot" cx="${tetherEnd.x.toFixed(2)}" cy="${tetherEnd.y.toFixed(2)}" r="5" fill="${escapeHtml(activeHobby.color)}" />
        </svg>

        ${satellitesMarkup}
      </div>

      <div class="orblyss-core" id="orblyss-core" style="--core-color: ${escapeHtml(activeHobby.color)};">
        <span class="orblyss-core-glyph">${activeHobby.glyphSvg}</span>
        <span class="orblyss-core-index font-mono">0${activeIndex + 1} / 0${total}</span>
        <strong class="orblyss-core-label">${escapeHtml(activeLabel)}</strong>
        <span class="orblyss-core-sub font-mono">${escapeHtml(dict.orblyssCoreTitle)}</span>
      </div>
    `;
  }

  function populateLifeModal() {
    const hobby = hobbies[activeIndex];
    if (!modalEl || !hobby) return;
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.es;
    const label = currentLang === 'en' ? hobby.labelEn : hobby.labelEs;
    const tag = currentLang === 'en' ? hobby.tagEn : hobby.tagEs;
    const story = currentLang === 'en' ? hobby.storyEn : hobby.storyEs;

    modalEl.style.setProperty('--life-color', hobby.color);
    if (modalImgEl) {
      modalImgEl.classList.remove('is-switching');
      modalImgEl.src = hobby.image;
      modalImgEl.alt = label;
      window.requestAnimationFrame(() => {
        modalImgEl.classList.add('is-switching');
      });
    }
    if (modalTagEl) modalTagEl.textContent = tag;
    if (modalTitleEl) modalTitleEl.textContent = label;
    if (modalDescEl) modalDescEl.textContent = story;
    if (modalIndexEl) modalIndexEl.textContent = `0${activeIndex + 1} / 0${hobbies.length}`;
    if (modalPrevBtn) modalPrevBtn.textContent = `← ${dict.lifeModalPrev}`;
    if (modalNextBtn) modalNextBtn.textContent = `${dict.lifeModalNext} →`;
    if (modalCloseBtn) modalCloseBtn.textContent = dict.modalCloseLabel;
  }

  function openLifeModal(index) {
    if (!modalEl) return;
    activeIndex = ((index % hobbies.length) + hobbies.length) % hobbies.length;
    syncCoreDisplay();
    populateLifeModal();

    lastFocusedEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    isModalOpen = true;
    modalEl.hidden = false;
    modalEl.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    window.dispatchEvent(new CustomEvent('brand:modalstate', { detail: { open: true } }));
    modalCloseBtn?.focus();
    window.dispatchEvent(new CustomEvent('brand:sfx', { detail: { type: 'orb', id: hobbies[activeIndex]?.id } }));
  }

  function closeLifeModal() {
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

  function stepLifeModal(delta) {
    activeIndex = (activeIndex + delta + hobbies.length) % hobbies.length;
    syncCoreDisplay();
    populateLifeModal();
    window.dispatchEvent(new CustomEvent('brand:sfx', { detail: { type: 'orb', id: hobbies[activeIndex]?.id } }));
  }

  ringEl.addEventListener('pointerover', (event) => {
    const sat = event.target instanceof Element ? event.target.closest('[data-hobby-index]') : null;
    if (!sat) return;
    const idx = Number.parseInt(sat.getAttribute('data-hobby-index') || '0', 10);
    if (!Number.isFinite(idx) || idx === activeIndex) return;
    activeIndex = idx;
    syncCoreDisplay();
  });

  ringEl.addEventListener('focusin', (event) => {
    const sat = event.target instanceof Element ? event.target.closest('[data-hobby-index]') : null;
    if (!sat) return;
    const idx = Number.parseInt(sat.getAttribute('data-hobby-index') || '0', 10);
    if (!Number.isFinite(idx) || idx === activeIndex) return;
    activeIndex = idx;
    syncCoreDisplay();
  });

  ringEl.addEventListener('click', (event) => {
    const sat = event.target instanceof Element ? event.target.closest('[data-hobby-index]') : null;
    if (!sat) return;
    const idx = Number.parseInt(sat.getAttribute('data-hobby-index') || '0', 10);
    if (!Number.isFinite(idx)) return;
    openLifeModal(idx);
  });

  modalCloseBtn?.addEventListener('click', closeLifeModal);
  modalPrevBtn?.addEventListener('click', () => stepLifeModal(-1));
  modalNextBtn?.addEventListener('click', () => stepLifeModal(1));

  modalEl?.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (event.target === modalEl || target?.hasAttribute('data-life-modal-close')) {
      closeLifeModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (!isModalOpen) return;
    if (event.key === 'Escape') {
      closeLifeModal();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      stepLifeModal(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      stepLifeModal(1);
    }
  });

  renderRing();

  return {
    render(lang) {
      currentLang = lang === 'en' ? 'en' : 'es';
      renderRing();
      if (isModalOpen) populateLifeModal();
    }
  };
}
