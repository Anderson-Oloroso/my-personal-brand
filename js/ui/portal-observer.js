/* ==========================================================================
   PORTAL OBSERVER — SYNC PROGRESS, PORTAL MORPHING, REVEALS & CURSOR GLARE
   ========================================================================== */

export function initPortalObserver() {
  const progressBar = document.getElementById('sync-progress-bar');
  const syncPercent = document.getElementById('sync-percent');
  const navLinks = Array.from(document.querySelectorAll('.hud-nav-link'));
  const portalSections = Array.from(document.querySelectorAll('[data-portal-section]'));

  let currentPortal = document.documentElement.dataset.portal || 'hero';
  let currentSectionId = portalSections[0]?.id || 'hero';
  let hasSettledInitial = false;
  let scrollRafPending = false;
  let scrollableHeight = 1;

  function recomputeScrollableHeight() {
    scrollableHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  }

  function updateScrollProgress() {
    scrollRafPending = false;
    const ratio = Math.min(1, Math.max(0, window.scrollY / scrollableHeight));
    const pct = Math.round(ratio * 100);

    if (progressBar) {
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
    if (syncPercent) {
      syncPercent.textContent = `${pct}%`;
    }
  }

  function highlightNavLink(sectionId, portalName) {
    if (!navLinks.length) return;
    let matchedAny = false;
    navLinks.forEach((link) => {
      const href = link.getAttribute('href') || '';
      const isMatch = href === `#${sectionId}`;
      link.classList.toggle('is-active', isMatch);
      if (isMatch) matchedAny = true;
    });

    if (!matchedAny) {
      navLinks.forEach((link) => {
        const href = link.getAttribute('href') || '';
        link.classList.toggle('is-active', href === `#${portalName}`);
      });
    }
  }

  function applyActiveSection(sectionEl) {
    if (!sectionEl) return;
    const nextPortal = sectionEl.dataset.portalSection || 'hero';
    const nextSectionId = sectionEl.id || nextPortal;

    if (nextSectionId !== currentSectionId) {
      currentSectionId = nextSectionId;
      highlightNavLink(currentSectionId, nextPortal);
    }

    if (nextPortal !== currentPortal) {
      currentPortal = nextPortal;
      document.documentElement.dataset.portal = currentPortal;
      window.dispatchEvent(
        new CustomEvent('brand:portalchange', {
          detail: { portal: currentPortal, sectionId: currentSectionId }
        })
      );
      if (hasSettledInitial) {
        window.dispatchEvent(
          new CustomEvent('brand:sfx', {
            detail: { type: 'portal', portal: currentPortal }
          })
        );
      }
    }
  }

  // Track intersection ratios & focal band so tall sections never lose focus
  const visibleRatios = new Map();

  function evaluateBestSection() {
    if (!portalSections.length) return;
    const focalY = window.innerHeight * 0.36;
    let bestSection = null;
    let bestScore = -Infinity;

    for (const section of portalSections) {
      const rect = section.getBoundingClientRect();
      const ratio = visibleRatios.get(section) || 0;
      const inFocalBand = rect.top <= focalY && rect.bottom >= focalY;
      const distanceToFocal = Math.abs((rect.top + Math.min(rect.bottom, rect.top + 320)) * 0.5 - focalY);
      const score = (inFocalBand ? 1000 : 0) + ratio * 250 - distanceToFocal * 0.15;
      if (score > bestScore) {
        bestScore = score;
        bestSection = section;
      }
    }

    if (bestSection) {
      applyActiveSection(bestSection);
    }
  }

  let sectionObserver = null;
  if ('IntersectionObserver' in window && portalSections.length) {
    sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleRatios.set(entry.target, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        evaluateBestSection();
      },
      {
        threshold: [0, 0.1, 0.25, 0.5, 0.75],
        rootMargin: '-12% 0px -28% 0px'
      }
    );

    portalSections.forEach((sec) => sectionObserver.observe(sec));
  }

  let sectionViewObserver = null;
  if ('IntersectionObserver' in window && portalSections.length) {
    sectionViewObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.classList.toggle('is-in-view', entry.isIntersecting);
        }
      },
      { rootMargin: '120px 0px', threshold: 0 }
    );

    const viewH = window.innerHeight || 900;
    portalSections.forEach((sec) => {
      const rect = sec.getBoundingClientRect();
      if (rect.bottom >= -120 && rect.top <= viewH + 120) {
        sec.classList.add('is-in-view');
      }
      sectionViewObserver.observe(sec);
    });
  }

  // Scroll reveals ([data-reveal]) — tracked via Set so loop stops once all revealed
  let revealObserver = null;
  const pendingReveals = new Set(document.querySelectorAll('[data-reveal]:not(.is-revealed)'));

  function revealVisibleImmediate() {
    if (!pendingReveals.size) return;
    const thresholdY = window.innerHeight * 1.08;
    for (const el of pendingReveals) {
      const rect = el.getBoundingClientRect();
      if (rect.top <= thresholdY) {
        el.classList.add('is-revealed');
        pendingReveals.delete(el);
        revealObserver?.unobserve(el);
      }
    }
  }

  function refreshReveals() {
    document.querySelectorAll('[data-reveal]:not(.is-revealed)').forEach((el) => {
      pendingReveals.add(el);
    });
    if (!pendingReveals.size) return;

    revealVisibleImmediate();

    if ('IntersectionObserver' in window) {
      if (!revealObserver) {
        revealObserver = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting) {
                entry.target.classList.add('is-revealed');
                pendingReveals.delete(entry.target);
                revealObserver?.unobserve(entry.target);
              }
            }
          },
          { threshold: 0.01, rootMargin: '80px 0px' }
        );
      }
      for (const el of pendingReveals) {
        revealObserver.observe(el);
      }
    } else {
      for (const el of pendingReveals) {
        el.classList.add('is-revealed');
      }
      pendingReveals.clear();
    }
  }

  let activeGlareCard = null;
  let activeGlareRect = null;
  let glareRafId = 0;
  let pendingClientX = 0;
  let pendingClientY = 0;

  function invalidateGlareRect() {
    activeGlareRect = null;
  }

  function handleScroll() {
    invalidateGlareRect();
    if (!scrollRafPending) {
      scrollRafPending = true;
      window.requestAnimationFrame(() => {
        updateScrollProgress();
        evaluateBestSection();
        revealVisibleImmediate();
      });
    }
  }

  function handlePointerOver(event) {
    const card = event.target instanceof Element ? event.target.closest('.hud-card') : null;
    if (card !== activeGlareCard) {
      activeGlareCard = card;
      activeGlareRect = card ? card.getBoundingClientRect() : null;
    }
  }

  function handlePointerMove(event) {
    const card = event.target instanceof Element ? event.target.closest('.hud-card') : null;
    if (!card) return;
    if (card !== activeGlareCard) {
      activeGlareCard = card;
      activeGlareRect = card.getBoundingClientRect();
    }
    pendingClientX = event.clientX;
    pendingClientY = event.clientY;
    if (!glareRafId) {
      glareRafId = window.requestAnimationFrame(() => {
        glareRafId = 0;
        if (!activeGlareCard) return;
        const rect = activeGlareRect || activeGlareCard.getBoundingClientRect();
        activeGlareRect = rect;
        const x = Math.max(0, Math.min(rect.width, pendingClientX - rect.left));
        const y = Math.max(0, Math.min(rect.height, pendingClientY - rect.top));
        activeGlareCard.style.setProperty('--mx', `${Math.round(x)}px`);
        activeGlareCard.style.setProperty('--my', `${Math.round(y)}px`);
      });
    }
  }

  function handleResize() {
    invalidateGlareRect();
    recomputeScrollableHeight();
    updateScrollProgress();
    evaluateBestSection();
    revealVisibleImmediate();
  }

  const bodyResizeObserver = typeof ResizeObserver !== 'undefined'
    ? new ResizeObserver(() => {
        recomputeScrollableHeight();
      })
    : null;
  if (bodyResizeObserver && document.body) {
    bodyResizeObserver.observe(document.body);
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('resize', handleResize, { passive: true });
  document.addEventListener('pointerover', handlePointerOver, { passive: true });
  document.addEventListener('pointermove', handlePointerMove, { passive: true });
  window.addEventListener('brand:langchange', () => {
    window.requestAnimationFrame(() => {
      recomputeScrollableHeight();
      refreshReveals();
    });
  });

  recomputeScrollableHeight();
  updateScrollProgress();
  highlightNavLink(currentSectionId, currentPortal);
  refreshReveals();
  window.requestAnimationFrame(() => {
    evaluateBestSection();
    hasSettledInitial = true;
  });

  return {
    refreshReveals,
    destroy() {
      sectionObserver?.disconnect();
      sectionViewObserver?.disconnect();
      revealObserver?.disconnect();
      bodyResizeObserver?.disconnect();
      if (glareRafId) window.cancelAnimationFrame(glareRafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('pointerover', handlePointerOver);
      document.removeEventListener('pointermove', handlePointerMove);
    }
  };
}
