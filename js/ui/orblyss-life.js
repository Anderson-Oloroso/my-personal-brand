/* ==========================================================================
   NÚCLEO ORBLYSS — VIDA FUERA DEL CÓDIGO (ANILLO RADIAL + ESCENA FOTOGRÁFICA)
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
  const stageEl = document.getElementById('life-photo-stage');
  const photoImgEl = document.getElementById('life-photo-img') || stageEl?.querySelector('img');
  const tagEl = document.getElementById('life-tag');
  const titleEl = document.getElementById('life-title');
  const descEl = document.getElementById('life-desc');

  if (!ringEl || !stageEl) return null;

  const hobbies = PORTFOLIO_DATA.hobbies;
  let currentLang = initialLang === 'en' ? 'en' : 'es';
  let activeIndex = 0;

  function renderRing() {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.es;
    const total = hobbies.length;
    const step = 360 / total;
    const gap = 8;
    const svgRadius = 152;
    const activeHobby = hobbies[activeIndex];
    const activeAngle = activeIndex * step;
    const tetherEnd = polarToCartesian(200, 200, svgRadius, activeAngle);

    const arcsMarkup = hobbies
      .map((hobby, idx) => {
        const start = idx * step - step * 0.5 + gap * 0.5;
        const end = idx * step + step * 0.5 - gap * 0.5;
        const isActive = idx === activeIndex;
        return `
          <path
            d="${describeArc(200, 200, svgRadius, start, end)}"
            fill="none"
            stroke="${escapeHtml(hobby.color)}"
            stroke-width="${isActive ? 7 : 4}"
            stroke-linecap="round"
            stroke-opacity="${isActive ? '0.95' : '0.35'}"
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
            title="${escapeHtml(label)}"
            style="left: ${pctX.toFixed(2)}%; top: ${pctY.toFixed(2)}%; --sat-color: ${escapeHtml(hobby.color)};"
          >
            <span class="orb-satellite-glyph">${hobby.glyphSvg}</span>
          </button>
        `;
      })
      .join('');

    const activeLabel = currentLang === 'en' ? activeHobby.labelEn : activeHobby.labelEs;

    ringEl.innerHTML = `
      <svg class="orblyss-svg" viewBox="0 0 400 400" aria-hidden="true">
        <defs>
          <filter id="orblyss-glow">
            <feGaussianBlur stdDeviation="3.5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <circle cx="200" cy="200" r="152" fill="none" stroke="rgba(148,163,184,0.14)" stroke-width="1"/>
        <circle cx="200" cy="200" r="106" fill="none" stroke="rgba(148,163,184,0.12)" stroke-dasharray="4 6" stroke-width="1"/>
        ${arcsMarkup}
        <line
          id="orblyss-tether"
          class="orblyss-tether"
          x1="200"
          y1="200"
          x2="${tetherEnd.x.toFixed(2)}"
          y2="${tetherEnd.y.toFixed(2)}"
          stroke="${escapeHtml(activeHobby.color)}"
          stroke-width="2.5"
          stroke-linecap="round"
          filter="url(#orblyss-glow)"
        />
        <circle cx="${tetherEnd.x.toFixed(2)}" cy="${tetherEnd.y.toFixed(2)}" r="5" fill="${escapeHtml(activeHobby.color)}" />
      </svg>

      <div class="orblyss-core" id="orblyss-core" style="--core-color: ${escapeHtml(activeHobby.color)};">
        <span class="orblyss-core-glyph">${activeHobby.glyphSvg}</span>
        <span class="orblyss-core-index font-mono">0${activeIndex + 1} / 0${total}</span>
        <strong class="orblyss-core-label">${escapeHtml(activeLabel)}</strong>
        <span class="orblyss-core-sub font-mono">${escapeHtml(dict.orblyssCoreTitle)}</span>
      </div>

      ${satellitesMarkup}
    `;
  }

  function updatePhotoStage(animate = true) {
    const hobby = hobbies[activeIndex];
    if (!hobby) return;

    const label = currentLang === 'en' ? hobby.labelEn : hobby.labelEs;
    const tag = currentLang === 'en' ? hobby.tagEn : hobby.tagEs;
    const story = currentLang === 'en' ? hobby.storyEn : hobby.storyEs;

    stageEl.style.setProperty('--life-color', hobby.color);

    if (animate) {
      stageEl.classList.remove('is-transitioning');
      void stageEl.offsetWidth;
      stageEl.classList.add('is-transitioning');
    }

    if (photoImgEl) {
      photoImgEl.src = hobby.image;
      photoImgEl.alt = label;
    }
    if (tagEl) {
      tagEl.textContent = tag;
    }
    if (titleEl) {
      titleEl.textContent = label;
    }
    if (descEl) {
      descEl.textContent = story;
    }
  }

  function renderAll(lang = currentLang, animatePhoto = false) {
    currentLang = lang === 'en' ? 'en' : 'es';
    renderRing();
    updatePhotoStage(animatePhoto);
  }

  ringEl.addEventListener('click', (event) => {
    const sat = event.target instanceof Element ? event.target.closest('[data-hobby-index]') : null;
    if (!sat) return;
    const idx = Number.parseInt(sat.getAttribute('data-hobby-index') || '0', 10);
    if (!Number.isFinite(idx) || idx === activeIndex) return;

    activeIndex = idx;
    renderAll(currentLang, true);
    window.dispatchEvent(
      new CustomEvent('brand:sfx', {
        detail: { type: 'orb', id: hobbies[activeIndex]?.id }
      })
    );
  });

  renderAll(currentLang, false);

  return {
    render(lang) {
      renderAll(lang, false);
    }
  };
}
