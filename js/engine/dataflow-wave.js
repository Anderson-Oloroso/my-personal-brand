/* ==========================================================================
   DATAFLOW WAVE ENGINE — VOLUMETRIC TELEMETRY SPECTRUM
   ========================================================================== */

const TAU = Math.PI * 2;
const DEFAULT_PRIMARY = [0, 240, 255];
const DEFAULT_SECONDARY = [139, 44, 245];
const WHITE_RGB = [248, 250, 252];

function parseRgbCssVar(varName, fallback) {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
  if (!raw) return [...fallback];
  const parts = raw.split(',').map((n) => Number.parseInt(n.trim(), 10));
  if (parts.length === 3 && parts.every((n) => Number.isFinite(n))) {
    return parts;
  }
  return [...fallback];
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function lerpRgb(out, target, t) {
  out[0] = lerp(out[0], target[0], t);
  out[1] = lerp(out[1], target[1], t);
  out[2] = lerp(out[2], target[2], t);
}

function mixRgb(a, b, t) {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
}

function rgba(rgb, alpha) {
  return `rgba(${Math.round(rgb[0])}, ${Math.round(rgb[1])}, ${Math.round(rgb[2])}, ${alpha.toFixed(3)})`;
}

export function initDataFlowWave(canvasEl) {
  if (!canvasEl) return null;
  const ctx = canvasEl.getContext('2d', { alpha: true });
  if (!ctx) return null;

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let prefersReducedMotion = motionQuery.matches;

  let width = 320;
  let height = 140;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  let primaryRgb = parseRgbCssVar('--accent-primary-rgb', DEFAULT_PRIMARY);
  let secondaryRgb = parseRgbCssVar('--accent-secondary-rgb', DEFAULT_SECONDARY);
  let targetPrimaryRgb = [...primaryRgb];
  let targetSecondaryRgb = [...secondaryRgb];

  function refreshPortalColors() {
    targetPrimaryRgb = parseRgbCssVar('--accent-primary-rgb', DEFAULT_PRIMARY);
    const cssSecondary = parseRgbCssVar('--accent-secondary-rgb', DEFAULT_SECONDARY);
    const isHero = document.documentElement.dataset.portal === 'hero';
    targetSecondaryRgb = isHero ? mixRgb(cssSecondary, DEFAULT_SECONDARY, 0.55) : cssSecondary;
  }

  refreshPortalColors();
  secondaryRgb = [...targetSecondaryRgb];

  const pointer = {
    x: 0.5,
    active: false,
    strength: 0
  };

  let time = 0;

  // 3 harmonic wave definitions (back -> mid -> primary crest)
  const harmonics = [
    {
      ampRatio: 0.16,
      freq1: 2.1,
      freq2: 4.3,
      speed1: 0.85,
      speed2: -1.15,
      phase: 0.6,
      fillAlphaTop: 0.14,
      strokeAlpha: 0.28,
      lineWidth: 1.0,
      colorMix: 0.92
    },
    {
      ampRatio: 0.21,
      freq1: 3.1,
      freq2: 5.7,
      speed1: -1.1,
      speed2: 1.55,
      phase: 2.1,
      fillAlphaTop: 0.19,
      strokeAlpha: 0.44,
      lineWidth: 1.25,
      colorMix: 0.48
    },
    {
      ampRatio: 0.27,
      freq1: 2.6,
      freq2: 6.4,
      speed1: 1.45,
      speed2: -2.05,
      phase: 0.0,
      fillAlphaTop: 0.28,
      strokeAlpha: 0.85,
      lineWidth: 1.85,
      colorMix: 0.0
    }
  ];

  // Bright traveling pulses riding along the primary crest
  const dataPulses = [
    { u: 0.12, speed: 0.24, size: 4.2, tail: 0.09 },
    { u: 0.46, speed: 0.31, size: 5.0, tail: 0.11 },
    { u: 0.78, speed: 0.21, size: 3.8, tail: 0.08 },
    { u: 0.31, speed: -0.17, size: 3.5, tail: 0.07 }
  ];

  function resize() {
    const rect = canvasEl.getBoundingClientRect();
    width = Math.max(1, Math.round(rect.width || canvasEl.clientWidth || 320));
    height = Math.max(1, Math.round(rect.height || canvasEl.clientHeight || 140));
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvasEl.width = Math.floor(width * dpr);
    canvasEl.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function evaluateWaveY(wave, u, baselineY) {
    // Smooth Hann-like edge taper so waves merge gracefully at horizontal borders
    const envelope = Math.sin(Math.PI * u);
    const amp = height * wave.ampRatio * (0.25 + 0.75 * envelope);

    const h1 = Math.sin(u * TAU * wave.freq1 + time * wave.speed1 + wave.phase);
    const h2 = 0.48 * Math.sin(u * TAU * wave.freq2 + time * wave.speed2 + wave.phase * 1.4);
    const h3 = 0.22 * Math.cos(u * TAU * (wave.freq1 + wave.freq2) * 0.65 + time * 1.9);

    let resonance = 0;
    if (pointer.strength > 0.01) {
      const dist = (u - pointer.x) * 4.5;
      resonance = Math.exp(-dist * dist) * pointer.strength * height * 0.09 * Math.sin(u * 26 - time * 5);
    }

    return baselineY - (h1 + h2 + h3) * amp * 0.62 - resonance;
  }

  function drawTelemetryGrid(baselineY) {
    const hairlines = [-0.28, -0.14, 0, 0.14, 0.28];
    ctx.lineWidth = 1;

    for (let i = 0; i < hairlines.length; i += 1) {
      const y = Math.round(baselineY + height * hairlines[i]) + 0.5;
      const isCenter = hairlines[i] === 0;
      ctx.strokeStyle = isCenter
        ? rgba(primaryRgb, 0.16)
        : rgba([148, 163, 184], 0.075);

      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Subtle vertical tick markers along the baseline
    const tickCount = Math.max(8, Math.floor(width / 36));
    ctx.strokeStyle = rgba(primaryRgb, 0.14);
    ctx.beginPath();
    for (let i = 1; i < tickCount; i += 1) {
      const x = Math.round((i / tickCount) * width) + 0.5;
      const tickHalf = i % 4 === 0 ? 5 : 2.5;
      ctx.moveTo(x, baselineY - tickHalf);
      ctx.lineTo(x, baselineY + tickHalf);
    }
    ctx.stroke();
  }

  function drawHarmonicWave(wave, baselineY) {
    const steps = Math.max(48, Math.min(140, Math.round(width / 4)));
    const color = mixRgb(primaryRgb, secondaryRgb, wave.colorMix);

    const points = new Array(steps + 1);
    for (let i = 0; i <= steps; i += 1) {
      const u = i / steps;
      points[i] = {
        x: u * width,
        y: evaluateWaveY(wave, u, baselineY)
      };
    }

    // Vertical translucent gradient fill down to bottom edge
    const fillGrad = ctx.createLinearGradient(0, baselineY - height * 0.34, 0, height);
    fillGrad.addColorStop(0, rgba(color, wave.fillAlphaTop));
    fillGrad.addColorStop(0.58, rgba(color, wave.fillAlphaTop * 0.28));
    fillGrad.addColorStop(1, rgba(color, 0));

    ctx.beginPath();
    ctx.moveTo(0, height);
    ctx.lineTo(points[0].x, points[0].y);
    for (let i = 1; i <= steps; i += 1) {
      ctx.lineTo(points[i].x, points[i].y);
    }
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fillStyle = fillGrad;
    ctx.fill();

    // Glowing crest stroke
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i <= steps; i += 1) {
      ctx.lineTo(points[i].x, points[i].y);
    }
    ctx.strokeStyle = rgba(color, wave.strokeAlpha);
    ctx.lineWidth = wave.lineWidth;
    ctx.stroke();
  }

  function drawCrestPulses(primaryWave, baselineY) {
    for (let i = 0; i < dataPulses.length; i += 1) {
      const p = dataPulses[i];
      const dir = Math.sign(p.speed) || 1;
      const pulseColor = i === 1 ? WHITE_RGB : i % 2 === 0 ? primaryRgb : secondaryRgb;

      // Tail hugging the exact harmonic crest
      const tailSamples = 10;
      for (let s = 0; s < tailSamples; s += 1) {
        const t0 = s / tailSamples;
        const t1 = (s + 1) / tailSamples;
        const u0 = p.u - dir * p.tail * t0;
        const u1 = p.u - dir * p.tail * t1;
        if (u0 < 0 || u0 > 1 || u1 < 0 || u1 > 1) continue;

        const x0 = u0 * width;
        const y0 = evaluateWaveY(primaryWave, u0, baselineY);
        const x1 = u1 * width;
        const y1 = evaluateWaveY(primaryWave, u1, baselineY);

        ctx.strokeStyle = rgba(primaryRgb, (1 - t0) * 0.72);
        ctx.lineWidth = Math.max(1, 3.0 * (1 - t0));
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      }

      const px = p.u * width;
      const py = evaluateWaveY(primaryWave, p.u, baselineY);
      const auraRadius = p.size * 3.2;

      const aura = ctx.createRadialGradient(px, py, 0, px, py, auraRadius);
      aura.addColorStop(0, rgba(WHITE_RGB, 0.95));
      aura.addColorStop(0.3, rgba(pulseColor, 0.85));
      aura.addColorStop(1, rgba(primaryRgb, 0));

      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(px, py, auraRadius, 0, TAU);
      ctx.fill();
    }
  }

  function render() {
    if (width <= 0 || height <= 0) return;
    ctx.clearRect(0, 0, width, height);

    const baselineY = height * 0.56;
    drawTelemetryGrid(baselineY);

    for (let i = 0; i < harmonics.length; i += 1) {
      drawHarmonicWave(harmonics[i], baselineY);
    }

    drawCrestPulses(harmonics[harmonics.length - 1], baselineY);
  }

  let rafId = 0;
  let lastTime = performance.now();
  let isIntersecting = true;
  let isRunning = false;

  function step(dt) {
    time += dt;
    const colorLerp = Math.min(1, dt * 5);
    lerpRgb(primaryRgb, targetPrimaryRgb, colorLerp);
    lerpRgb(secondaryRgb, targetSecondaryRgb, colorLerp);

    const targetStrength = pointer.active ? 1 : 0;
    pointer.strength = lerp(pointer.strength, targetStrength, Math.min(1, dt * 6));

    for (let i = 0; i < dataPulses.length; i += 1) {
      const p = dataPulses[i];
      p.u += p.speed * dt;
      if (p.u > 1.08) p.u = -0.08;
      else if (p.u < -0.08) p.u = 1.08;
    }
  }

  function loop(now) {
    if (!isRunning) return;
    const dt = Math.min(Math.max((now - lastTime) / 1000, 0), 0.05);
    lastTime = now;

    step(dt);
    render();

    if (!prefersReducedMotion) {
      rafId = window.requestAnimationFrame(loop);
    } else {
      isRunning = false;
    }
  }

  function syncLoopState() {
    const shouldRun = isIntersecting && !document.hidden;
    if (!shouldRun) {
      isRunning = false;
      window.cancelAnimationFrame(rafId);
      return;
    }

    if (prefersReducedMotion) {
      isRunning = false;
      window.cancelAnimationFrame(rafId);
      primaryRgb = [...targetPrimaryRgb];
      secondaryRgb = [...targetSecondaryRgb];
      render();
      return;
    }

    if (!isRunning) {
      isRunning = true;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(loop);
    }
  }

  function handlePointerMove(event) {
    const rect = canvasEl.getBoundingClientRect();
    if (!rect.width) return;
    pointer.active = true;
    pointer.x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
  }

  function handlePointerLeave() {
    pointer.active = false;
  }

  function handlePortalChange() {
    refreshPortalColors();
    if (prefersReducedMotion) {
      primaryRgb = [...targetPrimaryRgb];
      secondaryRgb = [...targetSecondaryRgb];
      render();
    }
  }

  function handleMotionChange(event) {
    prefersReducedMotion = event.matches;
    syncLoopState();
  }

  let resizeRafId = 0;
  const resizeObserver = typeof ResizeObserver !== 'undefined'
    ? new ResizeObserver(() => {
        if (resizeRafId) window.cancelAnimationFrame(resizeRafId);
        resizeRafId = window.requestAnimationFrame(() => {
          resizeRafId = 0;
          resize();
          if (prefersReducedMotion) render();
        });
      })
    : null;

  if (resizeObserver) {
    resizeObserver.observe(canvasEl);
  } else {
    window.addEventListener('resize', resize, { passive: true });
  }

  const intersectionObserver = typeof IntersectionObserver !== 'undefined'
    ? new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          isIntersecting = Boolean(entry && entry.isIntersecting);
          syncLoopState();
        },
        { threshold: 0.05 }
      )
    : null;

  if (intersectionObserver) {
    intersectionObserver.observe(canvasEl);
  }

  canvasEl.addEventListener('pointermove', handlePointerMove, { passive: true });
  canvasEl.addEventListener('pointerleave', handlePointerLeave, { passive: true });
  window.addEventListener('brand:portalchange', handlePortalChange);
  document.addEventListener('visibilitychange', syncLoopState);
  motionQuery.addEventListener('change', handleMotionChange);

  resize();
  syncLoopState();

  return {
    refreshPortalColors: handlePortalChange,
    destroy() {
      isRunning = false;
      window.cancelAnimationFrame(rafId);
      if (resizeObserver) resizeObserver.disconnect();
      else window.removeEventListener('resize', resize);
      if (intersectionObserver) intersectionObserver.disconnect();
      canvasEl.removeEventListener('pointermove', handlePointerMove);
      canvasEl.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('brand:portalchange', handlePortalChange);
      document.removeEventListener('visibilitychange', syncLoopState);
      motionQuery.removeEventListener('change', handleMotionChange);
    }
  };
}
