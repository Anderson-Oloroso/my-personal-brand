/* ==========================================================================
   GRÁFICA INTERACTIVA DE CONTRIBUCIONES GITHUB (LINE CHART SVG)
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

function buildSmoothPath(points) {
  if (!points.length) return '';
  if (points.length === 1) return `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;

  let d = `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    d += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }
  return d;
}

export function initGithubChart(initialLang = 'es') {
  const chartEl = document.getElementById('github-contrib-chart');
  const tooltipEl = document.getElementById('github-chart-tooltip');
  const totalEl = document.getElementById('gh-stat-total');
  const peakEl = document.getElementById('gh-stat-peak');
  const reposEl = document.getElementById('gh-stat-repos');

  if (!chartEl) return null;

  const data = PORTFOLIO_DATA.githubContributions;
  if (!data || !Array.isArray(data.series) || !data.series.length) return null;

  let currentLang = initialLang === 'en' ? 'en' : 'es';
  let activeIndex = data.series.length - 1;

  function renderChart(lang = currentLang) {
    currentLang = lang === 'en' ? 'en' : 'es';
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.es;
    const series = data.series;

    const peakEntry = series.reduce(
      (best, item) => (item.count > best.count ? item : best),
      series[0]
    );

    if (totalEl) totalEl.textContent = data.total.toLocaleString(currentLang === 'en' ? 'en-US' : 'es-GT');
    if (peakEl) {
      const peakLabel = currentLang === 'en' ? peakEntry.labelEn : peakEntry.labelEs;
      peakEl.textContent = `${peakEntry.count} (${peakLabel})`;
    }
    if (reposEl) reposEl.textContent = String(PORTFOLIO_DATA.profile.repoCount);

    const W = 820;
    const H = 260;
    const padL = 48;
    const padR = 24;
    const padT = 24;
    const padB = 40;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const maxVal = Math.max(...series.map((d) => d.count), 100);
    const yCeiling = Math.ceil(maxVal / 200) * 200;

    const points = series.map((item, idx) => {
      const x = padL + (series.length > 1 ? (idx / (series.length - 1)) * plotW : plotW / 2);
      const y = padT + plotH - (item.count / yCeiling) * plotH;
      return { ...item, idx, x, y };
    });

    const linePath = buildSmoothPath(points);
    const baselineY = padT + plotH;
    const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(2)} ${baselineY} L ${points[0].x.toFixed(2)} ${baselineY} Z`;

    const ySteps = 4;
    const gridLines = Array.from({ length: ySteps + 1 }, (_, i) => {
      const val = Math.round((yCeiling / ySteps) * i);
      const y = padT + plotH - (i / ySteps) * plotH;
      return `
        <line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="rgba(148,163,184,0.12)" stroke-dasharray="${i === 0 ? 'none' : '4 5'}" stroke-width="1"/>
        <text x="${padL - 10}" y="${(y + 4).toFixed(1)}" text-anchor="end" fill="#64748B" font-family="Fira Code, monospace" font-size="11">${val}</text>
      `;
    }).join('');

    const xLabels = points
      .map((pt) => {
        const lbl = currentLang === 'en' ? pt.labelEn : pt.labelEs;
        return `<text x="${pt.x.toFixed(1)}" y="${H - 12}" text-anchor="middle" fill="${pt.idx === activeIndex ? '#00F0FF' : '#94A3B8'}" font-family="Fira Code, monospace" font-size="11" font-weight="${pt.idx === activeIndex ? '700' : '400'}">${escapeHtml(lbl)}</text>`;
      })
      .join('');

    const activePt = points[activeIndex] || points[points.length - 1];

    const pointDots = points
      .map((pt) => {
        const isActive = pt.idx === activeIndex;
        const lbl = currentLang === 'en' ? pt.labelEn : pt.labelEs;
        return `
          <g class="gh-point-group" data-gh-index="${pt.idx}" tabindex="0" role="button" aria-label="${escapeHtml(lbl)}: ${pt.count} ${escapeHtml(dict.ghChartUnit)}">
            <circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="16" fill="transparent" class="gh-hit-target"/>
            ${isActive ? `<circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="10" fill="rgba(0, 240, 255, 0.18)" stroke="rgba(0, 240, 255, 0.55)" stroke-width="1.2"/>` : ''}
            <circle
              cx="${pt.x.toFixed(1)}"
              cy="${pt.y.toFixed(1)}"
              r="${isActive ? 5.2 : 3.6}"
              fill="${isActive ? '#00F0FF' : '#0D1220'}"
              stroke="${isActive ? '#F8FAFC' : '#8B2CF5'}"
              stroke-width="2"
              class="gh-point-dot"
            />
          </g>
        `;
      })
      .join('');

    chartEl.innerHTML = `
      <svg class="gh-line-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeHtml(dict.ghChartTitle)}">
        <defs>
          <linearGradient id="ghLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#00F0FF"/>
            <stop offset="55%" stop-color="#8B2CF5"/>
            <stop offset="100%" stop-color="#E100FF"/>
          </linearGradient>
          <linearGradient id="ghAreaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#00F0FF" stop-opacity="0.26"/>
            <stop offset="55%" stop-color="#8B2CF5" stop-opacity="0.12"/>
            <stop offset="100%" stop-color="#020307" stop-opacity="0"/>
          </linearGradient>
          <filter id="ghGlow" x="-10%" y="-20%" width="120%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        ${gridLines}
        <line x1="${activePt.x.toFixed(1)}" y1="${padT}" x2="${activePt.x.toFixed(1)}" y2="${baselineY}" stroke="rgba(0, 240, 255, 0.38)" stroke-dasharray="3 4" stroke-width="1.2"/>
        <path d="${areaPath}" fill="url(#ghAreaGrad)"/>
        <path d="${linePath}" fill="none" stroke="url(#ghLineGrad)" stroke-width="2.8" stroke-linecap="round" filter="url(#ghGlow)" class="gh-line-path"/>
        ${xLabels}
        ${pointDots}
      </svg>
    `;

    updateTooltip(activePt, dict);
  }

  function updateTooltip(pt, dict) {
    if (!tooltipEl || !pt) return;
    const lbl = currentLang === 'en' ? pt.labelEn : pt.labelEs;
    tooltipEl.innerHTML = `
      <span class="gh-tip-month font-mono">${escapeHtml(lbl)} 2026</span>
      <strong class="gh-tip-count">${pt.count} ${escapeHtml(dict.ghChartUnit)}</strong>
    `;
  }

  function selectPoint(idx, emitSfx = false) {
    if (!Number.isFinite(idx) || idx < 0 || idx >= data.series.length) return;
    if (idx === activeIndex) return;
    activeIndex = idx;
    renderChart(currentLang);
    if (emitSfx) {
      window.dispatchEvent(new CustomEvent('brand:sfx', { detail: { type: 'hover' } }));
    }
  }

  chartEl.addEventListener('pointerover', (event) => {
    const grp = event.target instanceof Element ? event.target.closest('[data-gh-index]') : null;
    if (!grp) return;
    const idx = Number.parseInt(grp.getAttribute('data-gh-index') || '', 10);
    selectPoint(idx, true);
  });

  chartEl.addEventListener('focusin', (event) => {
    const grp = event.target instanceof Element ? event.target.closest('[data-gh-index]') : null;
    if (!grp) return;
    const idx = Number.parseInt(grp.getAttribute('data-gh-index') || '', 10);
    selectPoint(idx, false);
  });

  chartEl.addEventListener('click', (event) => {
    const grp = event.target instanceof Element ? event.target.closest('[data-gh-index]') : null;
    if (!grp) return;
    const idx = Number.parseInt(grp.getAttribute('data-gh-index') || '', 10);
    selectPoint(idx, true);
  });

  renderChart(currentLang);

  return {
    render(lang) {
      renderChart(lang);
    }
  };
}
