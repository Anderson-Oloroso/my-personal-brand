/* ==========================================================================
   ISO SCANNER ENGINE — 3D VOLUMETRIC MULTI-TIER ARCHITECTURE STACK
   ========================================================================== */

const TAU = Math.PI * 2;
const DEFAULT_PRIMARY = [251, 113, 133];
const DEFAULT_SECONDARY = [245, 158, 11];
const WHITE_RGB = [250, 243, 236];

function parseRgbCssVar(varName, fallback) {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
  if (!raw) return [...fallback];
  const parts = raw.split(',').map((n) => Number.parseInt(n.trim(), 10));
  if (parts.length === 3 && parts.every((n) => Number.isFinite(n))) {
    return parts;
  }
  return [...fallback];
}

function parseColor(input, fallback) {
  if (!input || typeof input !== 'string') return [...fallback];
  const value = input.trim();

  if (value.startsWith('#')) {
    const hex = value.slice(1);
    if (hex.length === 3) {
      const r = Number.parseInt(hex[0] + hex[0], 16);
      const g = Number.parseInt(hex[1] + hex[1], 16);
      const b = Number.parseInt(hex[2] + hex[2], 16);
      if ([r, g, b].every(Number.isFinite)) return [r, g, b];
    } else if (hex.length === 6) {
      const r = Number.parseInt(hex.slice(0, 2), 16);
      const g = Number.parseInt(hex.slice(2, 4), 16);
      const b = Number.parseInt(hex.slice(4, 6), 16);
      if ([r, g, b].every(Number.isFinite)) return [r, g, b];
    }
  }

  const rgbMatch = value.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
  if (rgbMatch) {
    return [
      Number.parseInt(rgbMatch[1], 10),
      Number.parseInt(rgbMatch[2], 10),
      Number.parseInt(rgbMatch[3], 10)
    ];
  }

  const csvParts = value.split(',').map((n) => Number.parseInt(n.trim(), 10));
  if (csvParts.length === 3 && csvParts.every(Number.isFinite)) {
    return csvParts;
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

export function initIsoScanner(canvasEl) {
  if (!canvasEl) return null;
  const ctx = canvasEl.getContext('2d', { alpha: true });
  if (!ctx) return null;

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let prefersReducedMotion = motionQuery.matches;

  let width = 320;
  let height = 280;
  let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  let cacheFloorGlowKey = '';
  let cachedFloorGlowGrad = null;

  let primaryRgb = parseRgbCssVar('--accent-primary-rgb', DEFAULT_PRIMARY);
  let secondaryRgb = parseRgbCssVar('--accent-secondary-rgb', DEFAULT_SECONDARY);
  let laserRgb = [...primaryRgb];
  let targetPrimaryRgb = [...primaryRgb];
  let targetSecondaryRgb = [...secondaryRgb];
  let targetLaserRgb = [...primaryRgb];
  let hasCustomLaserColor = false;

  function refreshPortalColors() {
    targetPrimaryRgb = parseRgbCssVar('--accent-primary-rgb', DEFAULT_PRIMARY);
    const cssSecondary = parseRgbCssVar('--accent-secondary-rgb', DEFAULT_SECONDARY);
    const isHero = document.documentElement.dataset.portal === 'hero';
    targetSecondaryRgb = isHero ? mixRgb(cssSecondary, DEFAULT_SECONDARY, 0.55) : cssSecondary;
    if (!hasCustomLaserColor) {
      targetLaserRgb = [...targetPrimaryRgb];
    }
  }

  refreshPortalColors();
  secondaryRgb = [...targetSecondaryRgb];
  laserRgb = [...targetLaserRgb];

  const tiers = [
    { id: 'database', label: 'DATABASE ENGINE', baseOffset: 1, phase: 0.0, emphasis: 0.45 },
    { id: 'cache', label: 'REALTIME CACHE', baseOffset: 0, phase: 1.15, emphasis: 0.55 },
    { id: 'gateway', label: 'API GATEWAY', baseOffset: -1, phase: 2.3, emphasis: 0.65 }
  ];

  // Vertical data packets moving across the 3 architectural tiers
  const beamPackets = [
    { u: 0.15, speed: 0.48, xFrac: -0.34, yFrac: 0.12 },
    { u: 0.62, speed: -0.42, xFrac: 0.34, yFrac: 0.12 },
    { u: 0.38, speed: 0.56, xFrac: 0.0, yFrac: -0.22 },
    { u: 0.85, speed: -0.5, xFrac: 0.0, yFrac: 0.24 }
  ];

  const scanSparks = [];
  let time = 0;
  let pulseIntensity = 0.25;
  let selectedLayerMask = [1, 1, 1];

  function resize() {
    const rect = canvasEl.getBoundingClientRect();
    width = Math.max(1, Math.round(rect.width || canvasEl.clientWidth || 320));
    height = Math.max(1, Math.round(rect.height || canvasEl.clientHeight || 280));
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    canvasEl.width = Math.floor(width * dpr);
    canvasEl.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function isoProject(cx, cy, rx, ry, xNorm, yNorm, zShift = 0) {
    return {
      x: cx + (xNorm - yNorm) * rx,
      y: cy + (xNorm + yNorm) * ry + zShift
    };
  }

  function getTierCenterY(tier, cx, cy, stackGap) {
    const floatAmp = prefersReducedMotion ? 0 : 4.2;
    return cy + tier.baseOffset * stackGap + Math.sin(time * 1.5 + tier.phase) * floatAmp;
  }

  function emitScanSpark(cx, scanY, rx, ry) {
    if (prefersReducedMotion || scanSparks.length > 28) return;
    const u = (Math.random() - 0.5) * 1.9;
    const v = (Math.random() - 0.5) * 1.9;
    const pos = isoProject(cx, scanY, rx, ry, u * 0.5, v * 0.5, 0);
    const maxLife = 0.4 + Math.random() * 0.35;
    scanSparks.push({
      x: pos.x,
      y: pos.y,
      vx: (Math.random() - 0.5) * 26,
      vy: -18 - Math.random() * 34,
      life: maxLife,
      maxLife,
      size: 1.4 + Math.random() * 1.8
    });
  }

  function drawVerticalBeams(cx, topY, bottomY, rx, ry) {
    const anchors = [
      { xFrac: 0, yFrac: 0, width: 2.2, alpha: 0.35 },
      { xFrac: -0.68, yFrac: 0.24, width: 1.1, alpha: 0.2 },
      { xFrac: 0.68, yFrac: 0.24, width: 1.1, alpha: 0.2 },
      { xFrac: 0, yFrac: -0.44, width: 1.1, alpha: 0.18 }
    ];

    for (let i = 0; i < anchors.length; i += 1) {
      const a = anchors[i];
      const topPt = isoProject(cx, topY, rx, ry, a.xFrac * 0.5, a.yFrac * 0.5, 0);
      const botPt = isoProject(cx, bottomY, rx, ry, a.xFrac * 0.5, a.yFrac * 0.5, 0);

      const beamGrad = ctx.createLinearGradient(topPt.x, topPt.y, botPt.x, botPt.y);
      beamGrad.addColorStop(0, rgba(laserRgb, a.alpha * 0.5));
      beamGrad.addColorStop(0.5, rgba(primaryRgb, a.alpha * (0.9 + pulseIntensity * 0.6)));
      beamGrad.addColorStop(1, rgba(secondaryRgb, a.alpha * 0.5));

      ctx.strokeStyle = beamGrad;
      ctx.lineWidth = a.width;
      ctx.beginPath();
      ctx.moveTo(topPt.x, topPt.y);
      ctx.lineTo(botPt.x, botPt.y);
      ctx.stroke();
    }

    // Traveling data packets along vertical conduits (concentric circles, zero radialGradient)
    const outerPacketColor = rgba(laserRgb, 0.34);
    const corePacketColor = rgba(WHITE_RGB, 0.92);
    for (let i = 0; i < beamPackets.length; i += 1) {
      const p = beamPackets[i];
      const py = lerp(topY, bottomY, p.u);
      const pt = isoProject(cx, py, rx, ry, p.xFrac * 0.5, p.yFrac * 0.5, 0);

      ctx.fillStyle = outerPacketColor;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 6.5, 0, TAU);
      ctx.fill();

      ctx.fillStyle = corePacketColor;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 2.5, 0, TAU);
      ctx.fill();
    }
  }

  function drawIsoSlab(cx, cy, rx, ry, thickness, tier, tierIndex, scanGlow) {
    const activeBoost = Math.min(1, scanGlow * 0.85 + pulseIntensity * 0.45 * selectedLayerMask[tierIndex]);
    const accent = mixRgb(primaryRgb, laserRgb, 0.45 + activeBoost * 0.55);

    const t0 = { x: cx, y: cy - ry };
    const t1 = { x: cx + rx, y: cy };
    const t2 = { x: cx, y: cy + ry };
    const t3 = { x: cx - rx, y: cy };

    const b1 = { x: t1.x, y: t1.y + thickness };
    const b2 = { x: t2.x, y: t2.y + thickness };
    const b3 = { x: t3.x, y: t3.y + thickness };

    // Left extruded wall (darker obsidian-violet shade)
    const leftWallGrad = ctx.createLinearGradient(t3.x, t3.y, b2.x, b2.y);
    leftWallGrad.addColorStop(0, rgba(mixRgb(secondaryRgb, [8, 12, 24], 0.65), 0.72));
    leftWallGrad.addColorStop(1, rgba(mixRgb(accent, [6, 9, 18], 0.72), 0.58));
    ctx.beginPath();
    ctx.moveTo(t3.x, t3.y);
    ctx.lineTo(t2.x, t2.y);
    ctx.lineTo(b2.x, b2.y);
    ctx.lineTo(b3.x, b3.y);
    ctx.closePath();
    ctx.fillStyle = leftWallGrad;
    ctx.fill();

    // Right extruded wall (medium cyan/laser shade)
    const rightWallGrad = ctx.createLinearGradient(t2.x, t2.y, b1.x, b1.y);
    rightWallGrad.addColorStop(0, rgba(mixRgb(accent, [12, 18, 34], 0.52), 0.68));
    rightWallGrad.addColorStop(1, rgba(mixRgb(secondaryRgb, [10, 14, 28], 0.68), 0.52));
    ctx.beginPath();
    ctx.moveTo(t2.x, t2.y);
    ctx.lineTo(t1.x, t1.y);
    ctx.lineTo(b1.x, b1.y);
    ctx.lineTo(b2.x, b2.y);
    ctx.closePath();
    ctx.fillStyle = rightWallGrad;
    ctx.fill();

    // Top translucent volumetric facet
    const topGrad = ctx.createLinearGradient(t0.x, t0.y, t2.x, t2.y);
    topGrad.addColorStop(0, rgba(mixRgb(accent, WHITE_RGB, 0.22 + activeBoost * 0.25), 0.26 + activeBoost * 0.24));
    topGrad.addColorStop(0.55, rgba(mixRgb(secondaryRgb, accent, 0.45), 0.18 + activeBoost * 0.16));
    topGrad.addColorStop(1, rgba([10, 16, 32], 0.45));

    ctx.beginPath();
    ctx.moveTo(t0.x, t0.y);
    ctx.lineTo(t1.x, t1.y);
    ctx.lineTo(t2.x, t2.y);
    ctx.lineTo(t3.x, t3.y);
    ctx.closePath();
    ctx.fillStyle = topGrad;
    ctx.fill();

    // Inner circuit trace grid etched on top diamond (batched into single path)
    ctx.strokeStyle = rgba(accent, 0.22 + activeBoost * 0.36);
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    for (let g = -0.5; g <= 0.5; g += 0.5) {
      const a0 = isoProject(cx, cy, rx * 0.72, ry * 0.72, -0.5, g);
      const a1 = isoProject(cx, cy, rx * 0.72, ry * 0.72, 0.5, g);
      const b0 = isoProject(cx, cy, rx * 0.72, ry * 0.72, g, -0.5);
      const c1 = isoProject(cx, cy, rx * 0.72, ry * 0.72, g, 0.5);

      ctx.moveTo(a0.x, a0.y);
      ctx.lineTo(a1.x, a1.y);
      ctx.moveTo(b0.x, b0.y);
      ctx.lineTo(c1.x, c1.y);
    }
    ctx.stroke();

    // Crisp outer edges + front vertical spine
    ctx.strokeStyle = rgba(mixRgb(accent, WHITE_RGB, activeBoost * 0.45), 0.48 + activeBoost * 0.45);
    ctx.lineWidth = 1.2 + activeBoost * 0.6;
    ctx.beginPath();
    ctx.moveTo(t0.x, t0.y);
    ctx.lineTo(t1.x, t1.y);
    ctx.lineTo(t2.x, t2.y);
    ctx.lineTo(t3.x, t3.y);
    ctx.closePath();
    ctx.moveTo(t3.x, t3.y);
    ctx.lineTo(b3.x, b3.y);
    ctx.lineTo(b2.x, b2.y);
    ctx.lineTo(b1.x, b1.y);
    ctx.lineTo(t1.x, t1.y);
    ctx.moveTo(t2.x, t2.y);
    ctx.lineTo(b2.x, b2.y);
    ctx.stroke();

    // Subtle micro-callout on wide viewports
    if (width >= 250) {
      const tagStart = { x: t1.x + 6, y: t1.y };
      const tagEndX = Math.min(width - 8, t1.x + 22);
      ctx.strokeStyle = rgba(accent, 0.3 + activeBoost * 0.35);
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(tagStart.x, tagStart.y);
      ctx.lineTo(tagEndX, tagStart.y);
      ctx.stroke();

      ctx.font = '600 9px "Fira Code", ui-monospace, monospace';
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';
      ctx.fillStyle = rgba(mixRgb([148, 163, 184], WHITE_RGB, activeBoost), 0.65 + activeBoost * 0.3);
      ctx.fillText(tier.label, tagEndX + 4, tagStart.y);
    }
  }

  function drawLaserScanPlane(cx, scanY, rx, ry) {
    const planeRx = rx * 1.18;
    const planeRy = ry * 1.18;
    const beamReach = ry * 1.05;

    // Volumetric light curtain above and below the scan plane
    const coneGrad = ctx.createLinearGradient(0, scanY - beamReach, 0, scanY + beamReach);
    coneGrad.addColorStop(0, rgba(laserRgb, 0));
    coneGrad.addColorStop(0.5, rgba(laserRgb, 0.24 + pulseIntensity * 0.16));
    coneGrad.addColorStop(1, rgba(laserRgb, 0));

    ctx.beginPath();
    ctx.moveTo(cx - planeRx, scanY - beamReach * 0.45);
    ctx.lineTo(cx + planeRx, scanY - beamReach * 0.45);
    ctx.lineTo(cx + planeRx, scanY + beamReach * 0.45);
    ctx.lineTo(cx - planeRx, scanY + beamReach * 0.45);
    ctx.closePath();
    ctx.fillStyle = coneGrad;
    ctx.fill();

    // Sweeping isometric diamond plane
    const p0 = { x: cx, y: scanY - planeRy };
    const p1 = { x: cx + planeRx, y: scanY };
    const p2 = { x: cx, y: scanY + planeRy };
    const p3 = { x: cx - planeRx, y: scanY };

    ctx.beginPath();
    ctx.moveTo(p0.x, p0.y);
    ctx.lineTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.lineTo(p3.x, p3.y);
    ctx.closePath();

    ctx.fillStyle = rgba(laserRgb, 0.14 + pulseIntensity * 0.12);
    ctx.fill();
    ctx.strokeStyle = rgba(mixRgb(laserRgb, WHITE_RGB, 0.45), 0.78 + pulseIntensity * 0.2);
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Scan sparks drifting off the active plane
    for (let i = 0; i < scanSparks.length; i += 1) {
      const s = scanSparks[i];
      const alpha = Math.max(0, s.life / s.maxLife) * 0.85;
      ctx.fillStyle = rgba(mixRgb(laserRgb, WHITE_RGB, 0.5), alpha);
      ctx.fillRect(s.x - s.size * 0.5, s.y - s.size * 0.5, s.size, s.size);
    }
  }

  function render() {
    if (width <= 0 || height <= 0) return;
    ctx.clearRect(0, 0, width, height);

    const hasLabels = width >= 250;
    const cx = hasLabels ? width * 0.36 : width * 0.5;
    const cy = height * 0.5;
    const rx = Math.min(width * (hasLabels ? 0.25 : 0.34), height * 0.32, 92);
    const ry = rx * 0.48;
    const thickness = Math.max(10, rx * 0.18);
    const stackGap = Math.min(height * 0.23, rx * 0.72);

    // Subtle floor projection shadow below stack (cached)
    const floorY = cy + stackGap + thickness + ry * 1.15;
    const floorKey = `${Math.round(laserRgb[0])},${Math.round(laserRgb[1])},${Math.round(laserRgb[2])}|${Math.round(secondaryRgb[0])},${Math.round(secondaryRgb[1])},${Math.round(secondaryRgb[2])}|${Math.round(rx)}`;
    if (!cachedFloorGlowGrad || cacheFloorGlowKey !== floorKey) {
      cacheFloorGlowKey = floorKey;
      cachedFloorGlowGrad = ctx.createRadialGradient(0, 0, 2, 0, 0, rx * 1.3);
      cachedFloorGlowGrad.addColorStop(0, rgba(laserRgb, 0.2));
      cachedFloorGlowGrad.addColorStop(0.55, rgba(secondaryRgb, 0.09));
      cachedFloorGlowGrad.addColorStop(1, 'rgba(20, 16, 14, 0)');
    }
    ctx.save();
    ctx.translate(cx, floorY);
    ctx.scale(1, 0.42);
    ctx.fillStyle = cachedFloorGlowGrad;
    ctx.beginPath();
    ctx.arc(0, 0, rx * 1.3, 0, TAU);
    ctx.fill();
    ctx.restore();

    const tierPositions = tiers.map((tier) => getTierCenterY(tier, cx, cy, stackGap));
    const topY = tierPositions[2];
    const bottomY = tierPositions[0];

    // Laser scan elevation sweeps smoothly across stack height
    const scanSweep = prefersReducedMotion ? 0.5 : 0.5 + 0.5 * Math.sin(time * 1.35);
    const scanY = lerp(topY - ry * 0.4, bottomY + thickness + ry * 0.4, scanSweep);

    // Draw vertical conduits behind/between slabs
    drawVerticalBeams(cx, topY, bottomY + thickness, rx, ry);

    // Draw slabs from bottom to top (painter's order in isometric view)
    for (let i = 0; i < tiers.length; i += 1) {
      const slabY = tierPositions[i];
      const distToScan = Math.abs(scanY - (slabY + thickness * 0.4));
      const scanGlow = Math.max(0, 1 - distToScan / Math.max(24, stackGap * 0.7));
      drawIsoSlab(cx, slabY, rx, ry, thickness, tiers[i], i, scanGlow);
    }

    // Draw sweeping volumetric laser plane & sparks on top
    drawLaserScanPlane(cx, scanY, rx, ry);
  }

  let rafId = 0;
  let lastTime = performance.now();
  let isIntersecting = true;
  let isModalOpen = false;
  let isRunning = false;
  let sparkTimer = 0;

  function step(dt) {
    time += dt;
    const colorLerp = Math.min(1, dt * 5.2);
    lerpRgb(primaryRgb, targetPrimaryRgb, colorLerp);
    lerpRgb(secondaryRgb, targetSecondaryRgb, colorLerp);
    lerpRgb(laserRgb, targetLaserRgb, colorLerp);

    pulseIntensity = Math.max(0.22, pulseIntensity - dt * 0.65);

    for (let i = 0; i < beamPackets.length; i += 1) {
      const p = beamPackets[i];
      p.u += p.speed * dt;
      if (p.u > 1) p.u = 0;
      else if (p.u < 0) p.u = 1;
    }

    const hasLabels = width >= 250;
    const cx = hasLabels ? width * 0.36 : width * 0.5;
    const cy = height * 0.5;
    const rx = Math.min(width * (hasLabels ? 0.25 : 0.34), height * 0.32, 92);
    const ry = rx * 0.48;
    const thickness = Math.max(10, rx * 0.18);
    const stackGap = Math.min(height * 0.23, rx * 0.72);
    const topY = getTierCenterY(tiers[2], cx, cy, stackGap);
    const bottomY = getTierCenterY(tiers[0], cx, cy, stackGap);
    const scanSweep = 0.5 + 0.5 * Math.sin(time * 1.35);
    const scanY = lerp(topY - ry * 0.4, bottomY + thickness + ry * 0.4, scanSweep);

    sparkTimer += dt * (1 + pulseIntensity * 2);
    if (sparkTimer >= 0.08) {
      sparkTimer = 0;
      emitScanSpark(cx, scanY, rx, ry);
    }

    for (let i = scanSparks.length - 1; i >= 0; i -= 1) {
      const s = scanSparks[i];
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.life -= dt;
      if (s.life <= 0) {
        scanSparks.splice(i, 1);
      }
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
    const shouldRun = isIntersecting && !document.hidden && !isModalOpen;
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
      laserRgb = [...targetLaserRgb];
      render();
      return;
    }

    if (!isRunning) {
      isRunning = true;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(loop);
    }
  }

  function handleExpSelect(event) {
    const detail = event?.detail || {};
    if (detail.color) {
      targetLaserRgb = parseColor(detail.color, targetPrimaryRgb);
      hasCustomLaserColor = true;
    } else {
      targetLaserRgb = [...targetPrimaryRgb];
      hasCustomLaserColor = false;
    }

    pulseIntensity = 1.0;

    if (Array.isArray(detail.layers)) {
      selectedLayerMask = tiers.map((tier, idx) => {
        const matched = detail.layers.some((entry) => {
          if (typeof entry === 'number') return entry === idx || entry === idx + 1;
          const norm = String(entry).toLowerCase();
          return norm.includes(tier.id) || tier.label.toLowerCase().includes(norm);
        });
        return matched ? 1.0 : 0.35;
      });
    } else if (typeof detail.layers === 'number') {
      const count = Math.max(1, Math.min(3, detail.layers));
      selectedLayerMask = tiers.map((_, idx) => (idx < count ? 1.0 : 0.4));
    } else {
      selectedLayerMask = [1, 1, 1];
    }

    if (prefersReducedMotion) {
      laserRgb = [...targetLaserRgb];
      render();
    }
  }

  function handlePortalChange() {
    refreshPortalColors();
    if (prefersReducedMotion) {
      primaryRgb = [...targetPrimaryRgb];
      secondaryRgb = [...targetSecondaryRgb];
      if (!hasCustomLaserColor) laserRgb = [...targetLaserRgb];
      render();
    }
  }

  function handleMotionChange(event) {
    prefersReducedMotion = event.matches;
    if (prefersReducedMotion) scanSparks.length = 0;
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

  function handleModalState(event) {
    isModalOpen = Boolean(event?.detail?.open);
    syncLoopState();
  }

  window.addEventListener('brand:expselect', handleExpSelect);
  window.addEventListener('brand:portalchange', handlePortalChange);
  window.addEventListener('brand:modalstate', handleModalState);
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
      window.removeEventListener('brand:expselect', handleExpSelect);
      window.removeEventListener('brand:portalchange', handlePortalChange);
      window.removeEventListener('brand:modalstate', handleModalState);
      document.removeEventListener('visibilitychange', syncLoopState);
      motionQuery.removeEventListener('change', handleMotionChange);
    }
  };
}
