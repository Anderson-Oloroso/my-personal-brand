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

  function updateScrollProgress() {
    scrollRafPending = false;
    const doc = document.documentElement;
    const scrollable = Math.max(1, doc.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / scrollable));
    const pct = Math.round(ratio * 100);

    if (progressBar) {
      progressBar.style.width = `${pct}%`;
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

  // Scroll reveals ([data-reveal]) — immediate pass + observer so nothing stays stuck hidden
  let revealObserver = null;

  function revealVisibleImmediate() {
    const thresholdY = window.innerHeight * 1.08;
    document.querySelectorAll('[data-reveal]:not(.is-revealed)').forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= thresholdY) {
        el.classList.add('is-revealed');
        revealObserver?.unobserve(el);
      }
    });
  }

  function refreshReveals() {
    const targets = document.querySelectorAll('[data-reveal]:not(.is-revealed)');
    if (!targets.length) return;

    revealVisibleImmediate();

    if ('IntersectionObserver' in window) {
      if (!revealObserver) {
        revealObserver = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting) {
                entry.target.classList.add('is-revealed');
                revealObserver?.unobserve(entry.target);
              }
            }
          },
          { threshold: 0.01, rootMargin: '80px 0px' }
        );
      }
      document.querySelectorAll('[data-reveal]:not(.is-revealed)').forEach((el) => {
        revealObserver.observe(el);
      });
    } else {
      targets.forEach((el) => el.classList.add('is-revealed'));
    }
  }

  function handleScroll() {
    if (!scrollRafPending) {
      scrollRafPending = true;
      window.requestAnimationFrame(() => {
        updateScrollProgress();
        evaluateBestSection();
        revealVisibleImmediate();
      });
    }
  }

  function handlePointerMove(event) {
    const card = event.target instanceof Element ? event.target.closest('.hud-card') : null;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width, event.clientX - rect.left));
    const y = Math.max(0, Math.min(rect.height, event.clientY - rect.top));
    card.style.setProperty('--mx', `${Math.round(x)}px`);
    card.style.setProperty('--my', `${Math.round(y)}px`);
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('resize', () => {
    updateScrollProgress();
    evaluateBestSection();
    revealVisibleImmediate();
  }, { passive: true });
  document.addEventListener('pointermove', handlePointerMove, { passive: true });
  window.addEventListener('brand:langchange', () => {
    window.requestAnimationFrame(refreshReveals);
  });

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
      revealObserver?.disconnect();
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('pointermove', handlePointerMove);
    }
  };
}
