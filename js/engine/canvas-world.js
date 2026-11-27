/* ==========================================================================
   CANVAS WORLD ENGINE 60 FPS — OBSIDIAN PERSPECTIVE GRID & PHYSICS CUBE
   ========================================================================== */

const TAU = Math.PI * 2;
const HALF_PI = Math.PI / 2;

// Controlled opacity caps (0.24 - 0.32) for crisp motion and high text legibility
const ALPHA_GRID = 0.22;
const ALPHA_OBSTACLES = 0.26;
const ALPHA_CUBE = 0.30;
const ALPHA_TRAIL = 0.27;
const ALPHA_PARTICLES = 0.25;
const ALPHA_SPECULAR = 0.32;

const DEFAULT_PRIMARY = [0, 240, 255];     // Electric Cyan
const DEFAULT_SECONDARY = [139, 44, 245];  // Luminous Violet

function parseRgbCssVar(varName, fallback) {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
  if (!raw) return [...fallback];
  const parts = raw.split(',').map((n) => Number.parseInt(n.trim(), 10));
  if (parts.length === 3 && parts.every((n) => Number.isFinite(n))) {
    return parts;
  }
  return [...fallback];
}

function lerp(start, end, factor) {
  return start + (end - start) * factor;
}

function lerpRgb(out, target, factor) {
  out[0] = lerp(out[0], target[0], factor);
  out[1] = lerp(out[1], target[1], factor);
  out[2] = lerp(out[2], target[2], factor);
}

function mixRgb(a, b, t) {
  return [
    lerp(a[0], b[0], t),
    lerp(a[1], b[1], t),
    lerp(a[2], b[2], t)
  ];
}

function rgba(rgb, alpha) {
  return `rgba(${Math.round(rgb[0])}, ${Math.round(rgb[1])}, ${Math.round(rgb[2])}, ${alpha.toFixed(3)})`;
}

export function initCanvasWorld(canvasEl) {
  if (!canvasEl) return null;
  const ctx = canvasEl.getContext('2d', { alpha: true });
  if (!ctx) return null;

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let prefersReducedMotion = motionQuery.matches;

  let width = window.innerWidth;
  let height = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  // Portal-synchronized palette with violet/cyan dual-tone balance
  let primaryRgb = parseRgbCssVar('--accent-primary-rgb', DEFAULT_PRIMARY);
  let secondaryRgb = parseRgbCssVar('--accent-secondary-rgb', DEFAULT_SECONDARY);
  let targetPrimaryRgb = [...primaryRgb];
  let targetSecondaryRgb = mixRgb(secondaryRgb, DEFAULT_SECONDARY, 0.45);

  function refreshPortalColors() {
    targetPrimaryRgb = parseRgbCssVar('--accent-primary-rgb', DEFAULT_PRIMARY);
    const cssSecondary = parseRgbCssVar('--accent-secondary-rgb', DEFAULT_SECONDARY);
    const isHeroPortal = document.documentElement.dataset.portal === 'hero';
    targetSecondaryRgb = isHeroPortal
      ? mixRgb(cssSecondary, DEFAULT_SECONDARY, 0.6)
      : cssSecondary;
  }

  refreshPortalColors();
  secondaryRgb = [...targetSecondaryRgb];

  const pointer = {
    normX: 0,
    normY: 0,
    smoothX: 0,
    smoothY: 0,
    active: false
  };

  let lastScrollY = window.scrollY;
  let scrollBoost = 0;

  const BASE_SPEED = 295;
  let gridPhase = 0;
  let elapsedTime = 0;

  // Geometry Dash style physics cube
  const cube = {
    size: 34,
    x: 0,
    yOffset: 0,
    vy: 0,
    gravity: 2480,
    jumpVelocity: 850,
    onGround: true,
    angle: 0,
    targetAngle: 0,
    rotationRate: 0,
    jumps: 0
  };

  const trail = [];
  const sparks = [];
  const obstacles = [];
  let spawnTimer = 0.85;

  // Layered parallax luminous dust (far, mid, near depth tiers)
  const DUST_COUNT = prefersReducedMotion ? 20 : 54;
  const dustParticles = Array.from({ length: DUST_COUNT }, (_, idx) => createDust(idx, true));

  function createDust(index, randomY = false) {
    const layer = index % 3; // 0 = far, 1 = mid, 2 = near
    const depth = 0.35 + layer * 0.35;
    return {
      layer,
      depth,
      x: Math.random() * width,
      y: randomY ? Math.random() * (height * 0.75) : height * 0.74,
      vx: (Math.random() - 0.5) * (10 + layer * 8),
      vy: (-8 - Math.random() * 18) * depth,
      size: 1.2 + layer * 0.9 + Math.random() * 1.1,
      alpha: 0.35 + layer * 0.22 + Math.random() * 0.25,
      phase: Math.random() * TAU
    };
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvasEl.width = Math.floor(width * dpr);
    canvasEl.height = Math.floor(height * dpr);
    canvasEl.style.width = `${width}px`;
    canvasEl.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    cube.size = width < 640 ? 28 : 34;
    cube.x = Math.max(64, Math.min(width * 0.2, 280));
  }

  function getHorizonY() {
    const baseHorizon = height * 0.75;
    const parallax = pointer.smoothY * 14;
    return baseHorizon + parallax;
  }

  function emitSparks(x, y, count, upwardBias = 1) {
    if (prefersReducedMotion) return;
    for (let i = 0; i < count; i += 1) {
      const maxLife = 0.34 + Math.random() * 0.26;
      sparks.push({
        x,
        y,
        vx: -70 - Math.random() * 140 + (Math.random() - 0.5) * 95,
        vy: (-45 - Math.random() * 165) * upwardBias,
        life: maxLife,
        maxLife,
        size: 1.6 + Math.random() * 2.2,
        useSecondary: i % 3 === 0
      });
    }
  }

  function triggerJump() {
    if (!cube.onGround) return;
    cube.onGround = false;
    cube.vy = cube.jumpVelocity;
    const airTime = (2 * cube.jumpVelocity) / cube.gravity;
    cube.targetAngle = cube.angle + HALF_PI;
    cube.rotationRate = HALF_PI / airTime;
    cube.jumps += 1;
    emitSparks(cube.x, getHorizonY(), 7, 0.9);
  }

  function spawnObstacle() {
    const cluster = Math.random() < 0.3 ? 2 : 1;
    const spikeWidth = width < 640 ? 24 : 28;
    const spikeHeight = width < 640 ? 30 : 36;
    obstacles.push({
      x: width + 60,
      count: cluster,
      spikeWidth,
      spikeHeight,
      totalWidth: cluster * spikeWidth
    });
  }

  function updatePhysics(dt) {
    elapsedTime += dt;

    const colorLerp = Math.min(1, dt * 4.5);
    lerpRgb(primaryRgb, targetPrimaryRgb, colorLerp);
    lerpRgb(secondaryRgb, targetSecondaryRgb, colorLerp);

    pointer.smoothX = lerp(pointer.smoothX, pointer.normX, Math.min(1, dt * 6));
    pointer.smoothY = lerp(pointer.smoothY, pointer.normY, Math.min(1, dt * 6));

    scrollBoost = Math.max(0, scrollBoost - dt * 260);
    const speed = prefersReducedMotion ? 36 : BASE_SPEED + scrollBoost;

    gridPhase = (gridPhase + (speed / 280) * dt) % 1;

    const horizonY = getHorizonY();
    for (let i = 0; i < dustParticles.length; i += 1) {
      const p = dustParticles[i];
      p.phase += dt * (1.1 + p.layer * 0.35);
      p.x += (p.vx - speed * 0.03 * p.depth + pointer.smoothX * 18 * p.depth) * dt;
      p.y += p.vy * dt;

      if (p.y < -16 || p.x < -24 || p.x > width + 24) {
        p.x = Math.random() * width;
        p.y = horizonY - 6 - Math.random() * 34;
        p.vy = (-10 - Math.random() * 20) * p.depth;
      }
    }

    if (prefersReducedMotion) return;

    spawnTimer -= dt * (speed / BASE_SPEED);
    if (spawnTimer <= 0) {
      spawnObstacle();
      spawnTimer = 1.3 + Math.random() * 1.1;
    }

    const airTime = (2 * cube.jumpVelocity) / cube.gravity;
    const jumpSpan = speed * airTime;
    let shouldAutoJump = false;

    for (let i = obstacles.length - 1; i >= 0; i -= 1) {
      const obs = obstacles[i];
      obs.x -= speed * dt;

      const obsCenter = obs.x + obs.totalWidth * 0.5;
      const distanceAhead = obsCenter - cube.x;
      if (cube.onGround && distanceAhead > 16 && distanceAhead <= jumpSpan * 0.49) {
        shouldAutoJump = true;
      }

      if (obs.x + obs.totalWidth < -80) {
        obstacles.splice(i, 1);
      }
    }

    if (shouldAutoJump) {
      triggerJump();
    }

    if (!cube.onGround) {
      cube.yOffset += cube.vy * dt;
      cube.vy -= cube.gravity * dt;
      cube.angle = Math.min(cube.targetAngle, cube.angle + cube.rotationRate * dt);

      if (cube.yOffset <= 0) {
        cube.yOffset = 0;
        cube.vy = 0;
        cube.onGround = true;
        cube.angle = Math.round(cube.angle / HALF_PI) * HALF_PI;
        emitSparks(cube.x, horizonY, 6, 0.75);
      }
    }

    const cubeCenterY = horizonY - cube.size * 0.5 - cube.yOffset;
    trail.push({
      x: cube.x,
      y: cubeCenterY,
      size: cube.size * 0.56,
      angle: cube.angle,
      life: 1
    });

    for (let i = trail.length - 1; i >= 0; i -= 1) {
      const seg = trail[i];
      seg.x -= speed * dt;
      seg.life -= dt * 3.0;
      if (seg.life <= 0) {
        trail.splice(i, 1);
      }
    }

    for (let i = sparks.length - 1; i >= 0; i -= 1) {
      const s = sparks[i];
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vy += 490 * dt;
      s.life -= dt;
      if (s.life <= 0) {
        sparks.splice(i, 1);
      }
    }
  }

  function drawPerspectiveGrid(horizonY) {
    const vanishX = width * 0.5 + pointer.smoothX * 68;
    const floorHeight = height - horizonY;
    if (floorHeight <= 10) return;

    // Deep obsidian #020307 atmospheric horizon bloom
    const glowGrad = ctx.createRadialGradient(
      vanishX,
      horizonY,
      8,
      vanishX,
      horizonY,
      Math.max(width * 0.58, 420)
    );
    glowGrad.addColorStop(0, rgba(primaryRgb, 0.14));
    glowGrad.addColorStop(0.38, rgba(secondaryRgb, 0.09));
    glowGrad.addColorStop(0.75, 'rgba(2, 3, 7, 0.35)');
    glowGrad.addColorStop(1, 'rgba(2, 3, 7, 0)');
    ctx.fillStyle = glowGrad;
    ctx.fillRect(0, horizonY - 150, width, floorHeight + 150);

    // Dual-tone perspective floor gradient for vertical rails
    const railGrad = ctx.createLinearGradient(0, horizonY, 0, height);
    railGrad.addColorStop(0, rgba(secondaryRgb, 0.03));
    railGrad.addColorStop(0.28, rgba(secondaryRgb, ALPHA_GRID * 0.72));
    railGrad.addColorStop(0.72, rgba(primaryRgb, ALPHA_GRID * 0.92));
    railGrad.addColorStop(1, rgba(primaryRgb, ALPHA_GRID));

    ctx.lineWidth = 1;
    ctx.strokeStyle = railGrad;
    ctx.beginPath();
    const columns = 18;
    for (let i = -columns; i <= columns; i += 1) {
      const bottomX = vanishX + i * (width / 9.5);
      const topX = vanishX + i * 24;
      ctx.moveTo(topX, horizonY);
      ctx.lineTo(bottomX, height + 2);
    }
    ctx.stroke();

    // Exponentially spaced horizontal grid lines with depth-based violet/cyan blend
    const rows = 12;
    for (let r = 0; r < rows; r += 1) {
      const t = (r + gridPhase) / rows;
      const depth = t * t;
      const y = horizonY + depth * floorHeight;
      const fade = Math.min(1, depth * 2.2);
      const rowColor = mixRgb(secondaryRgb, primaryRgb, depth);

      ctx.strokeStyle = rgba(rowColor, ALPHA_GRID * fade);
      ctx.lineWidth = 0.8 + depth * 0.6;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Obsidian #020307 fog band softening the vanishing horizon
    const fogGrad = ctx.createLinearGradient(0, horizonY - 22, 0, horizonY + floorHeight * 0.36);
    fogGrad.addColorStop(0, 'rgba(2, 3, 7, 0.88)');
    fogGrad.addColorStop(0.32, 'rgba(2, 3, 7, 0.56)');
    fogGrad.addColorStop(1, 'rgba(2, 3, 7, 0)');
    ctx.fillStyle = fogGrad;
    ctx.fillRect(0, horizonY - 22, width, floorHeight * 0.36 + 22);

    // Crisp dual-tone horizon track rail
    const horizonLineGrad = ctx.createLinearGradient(0, 0, width, 0);
    horizonLineGrad.addColorStop(0, rgba(secondaryRgb, 0.16));
    horizonLineGrad.addColorStop(0.5, rgba(primaryRgb, ALPHA_CUBE));
    horizonLineGrad.addColorStop(1, rgba(secondaryRgb, 0.16));
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = horizonLineGrad;
    ctx.beginPath();
    ctx.moveTo(0, horizonY);
    ctx.lineTo(width, horizonY);
    ctx.stroke();
  }

  function drawDust() {
    for (let i = 0; i < dustParticles.length; i += 1) {
      const p = dustParticles[i];
      const twinkle = 0.58 + 0.42 * Math.sin(p.phase);
      const color = i % 3 === 0 ? secondaryRgb : primaryRgb;
      const alpha = ALPHA_PARTICLES * p.alpha * twinkle;

      if (p.layer === 2) {
        const halo = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2.8);
        halo.addColorStop(0, rgba(color, alpha * 0.9));
        halo.addColorStop(1, rgba(color, 0));
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 2.8, 0, TAU);
        ctx.fill();
      }

      ctx.fillStyle = rgba(color, alpha);
      ctx.fillRect(p.x - p.size * 0.5, p.y - p.size * 0.5, p.size, p.size);
    }
  }

  function drawObstacles(horizonY) {
    if (prefersReducedMotion) return;

    for (let i = 0; i < obstacles.length; i += 1) {
      const obs = obstacles[i];
      for (let k = 0; k < obs.count; k += 1) {
        const left = obs.x + k * obs.spikeWidth;
        const mid = left + obs.spikeWidth * 0.5;
        const right = left + obs.spikeWidth;
        const top = horizonY - obs.spikeHeight;

        const spikeFill = ctx.createLinearGradient(mid, top, mid, horizonY);
        spikeFill.addColorStop(0, rgba(secondaryRgb, 0.14));
        spikeFill.addColorStop(1, rgba(secondaryRgb, 0.02));

        ctx.beginPath();
        ctx.moveTo(left, horizonY);
        ctx.lineTo(mid, top);
        ctx.lineTo(right, horizonY);
        ctx.closePath();
        ctx.fillStyle = spikeFill;
        ctx.fill();

        ctx.lineWidth = 1.6;
        ctx.strokeStyle = rgba(secondaryRgb, ALPHA_OBSTACLES);
        ctx.stroke();

        // Crisp specular wireframe facet
        ctx.beginPath();
        ctx.moveTo(mid, top + 4);
        ctx.lineTo(mid, horizonY);
        ctx.strokeStyle = rgba([248, 250, 252], ALPHA_OBSTACLES * 0.55);
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
  }

  function drawCubeAndTrail(horizonY) {
    // Tapered plasma ribbon trail
    if (!prefersReducedMotion && trail.length > 1) {
      const tail = trail[0];
      const head = trail[trail.length - 1];
      const ribbonGrad = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y);
      ribbonGrad.addColorStop(0, rgba(secondaryRgb, 0));
      ribbonGrad.addColorStop(0.55, rgba(secondaryRgb, ALPHA_TRAIL * 0.52));
      ribbonGrad.addColorStop(1, rgba(primaryRgb, ALPHA_TRAIL));

      ctx.beginPath();
      for (let i = 0; i < trail.length; i += 1) {
        const seg = trail[i];
        const halfThick = Math.max(1, seg.size * 0.28 * seg.life);
        if (i === 0) ctx.moveTo(seg.x, seg.y - halfThick);
        else ctx.lineTo(seg.x, seg.y - halfThick);
      }
      for (let i = trail.length - 1; i >= 0; i -= 1) {
        const seg = trail[i];
        const halfThick = Math.max(1, seg.size * 0.28 * seg.life);
        ctx.lineTo(seg.x, seg.y + halfThick);
      }
      ctx.closePath();
      ctx.fillStyle = ribbonGrad;
      ctx.fill();

      // Subtle wireframe ghost echoes
      for (let i = 0; i < trail.length; i += 4) {
        const seg = trail[i];
        const half = seg.size * 0.48 * seg.life;
        ctx.save();
        ctx.translate(seg.x, seg.y);
        ctx.rotate(seg.angle);
        ctx.strokeStyle = rgba(primaryRgb, ALPHA_TRAIL * seg.life * 0.55);
        ctx.lineWidth = 1;
        ctx.strokeRect(-half, -half, half * 2, half * 2);
        ctx.restore();
      }
    }

    // Takeoff and landing sparks
    if (!prefersReducedMotion) {
      for (let i = 0; i < sparks.length; i += 1) {
        const s = sparks[i];
        const alpha = Math.max(0, s.life / s.maxLife) * ALPHA_CUBE;
        const sparkRgb = s.useSecondary ? secondaryRgb : primaryRgb;
        ctx.fillStyle = rgba(sparkRgb, alpha);
        ctx.fillRect(s.x - s.size * 0.5, s.y - s.size * 0.5, s.size, s.size);
      }
    }

    // Main physics cube (rendered at controlled opacity 0.24 - 0.32 with crisp specular edges)
    const half = cube.size * 0.5;
    const hoverFloat = prefersReducedMotion ? Math.sin(elapsedTime * 1.2) * 2 : 0;
    const centerY = horizonY - half - cube.yOffset + hoverFloat;

    ctx.save();
    ctx.translate(cube.x, centerY);
    ctx.rotate(cube.angle);

    const bodyGrad = ctx.createLinearGradient(-half, -half, half, half);
    bodyGrad.addColorStop(0, rgba(primaryRgb, 0.14));
    bodyGrad.addColorStop(1, rgba(secondaryRgb, 0.08));
    ctx.fillStyle = bodyGrad;
    ctx.fillRect(-half, -half, cube.size, cube.size);

    // Outer neon border
    ctx.lineWidth = 2;
    ctx.strokeStyle = rgba(primaryRgb, ALPHA_CUBE);
    ctx.strokeRect(-half, -half, cube.size, cube.size);

    // Specular top-left edge highlight for dimensional crispness
    ctx.beginPath();
    ctx.moveTo(-half + 1, half - 2);
    ctx.lineTo(-half + 1, -half + 1);
    ctx.lineTo(half - 2, -half + 1);
    ctx.strokeStyle = rgba([248, 250, 252], ALPHA_SPECULAR * 0.72);
    ctx.lineWidth = 1.1;
    ctx.stroke();

    // Inner geometric core
    const inner = cube.size * 0.25;
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = rgba(secondaryRgb, ALPHA_CUBE);
    ctx.strokeRect(-inner, -inner, inner * 2, inner * 2);

    ctx.fillStyle = rgba(primaryRgb, ALPHA_SPECULAR);
    ctx.fillRect(-3, -3, 6, 6);

    ctx.restore();
  }

  function render() {
    ctx.clearRect(0, 0, width, height);
    const horizonY = getHorizonY();
    drawPerspectiveGrid(horizonY);
    drawDust();
    drawObstacles(horizonY);
    drawCubeAndTrail(horizonY);
  }

  let rafId = 0;
  let lastTimestamp = performance.now();
  let running = true;
  let fpsFrameCount = 0;
  let fpsAccumulator = 0;
  let currentFps = 60;

  window.__CYBER_CANVAS_STATS__ = {
    fps: 60,
    opacityCaps: {
      grid: ALPHA_GRID,
      obstacles: ALPHA_OBSTACLES,
      cube: ALPHA_CUBE,
      trail: ALPHA_TRAIL,
      specular: ALPHA_SPECULAR
    },
    cube: {
      onGround: true,
      jumps: 0,
      yOffset: 0,
      angleDeg: 0
    },
    activeObstacles: 0,
    reducedMotion: prefersReducedMotion
  };

  function loop(now) {
    if (!running) return;
    const rawDt = (now - lastTimestamp) / 1000;
    lastTimestamp = now;
    const dt = Math.min(Math.max(rawDt, 0), 0.05);

    fpsFrameCount += 1;
    fpsAccumulator += rawDt;
    if (fpsAccumulator >= 0.5) {
      currentFps = Math.round(fpsFrameCount / fpsAccumulator);
      fpsFrameCount = 0;
      fpsAccumulator = 0;
    }

    updatePhysics(dt);
    render();

    window.__CYBER_CANVAS_STATS__.fps = currentFps;
    window.__CYBER_CANVAS_STATS__.activeObstacles = obstacles.length;
    window.__CYBER_CANVAS_STATS__.reducedMotion = prefersReducedMotion;
    window.__CYBER_CANVAS_STATS__.cube = {
      onGround: cube.onGround,
      jumps: cube.jumps,
      yOffset: Math.round(cube.yOffset),
      angleDeg: Math.round((cube.angle * 180) / Math.PI) % 360
    };

    rafId = window.requestAnimationFrame(loop);
  }

  function handlePointerMove(event) {
    pointer.active = true;
    pointer.normX = (event.clientX / Math.max(width, 1) - 0.5) * 2;
    pointer.normY = (event.clientY / Math.max(height, 1) - 0.5) * 2;
  }

  function handleScroll() {
    const currentY = window.scrollY;
    const delta = Math.abs(currentY - lastScrollY);
    lastScrollY = currentY;
    scrollBoost = Math.min(260, scrollBoost + delta * 0.9);
  }

  function handleVisibilityChange() {
    if (document.hidden) {
      running = false;
      window.cancelAnimationFrame(rafId);
    } else if (!running) {
      running = true;
      lastTimestamp = performance.now();
      rafId = window.requestAnimationFrame(loop);
    }
  }

  function handleMotionChange(event) {
    prefersReducedMotion = event.matches;
    if (prefersReducedMotion) {
      obstacles.length = 0;
      trail.length = 0;
      sparks.length = 0;
      cube.yOffset = 0;
      cube.vy = 0;
      cube.onGround = true;
      cube.angle = 0;
    }
  }

  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('pointermove', handlePointerMove, { passive: true });
  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('brand:portalchange', refreshPortalColors);
  document.addEventListener('visibilitychange', handleVisibilityChange);
  motionQuery.addEventListener('change', handleMotionChange);

  resize();
  rafId = window.requestAnimationFrame(loop);

  return {
    refreshPortalColors,
    destroy() {
      running = false;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('brand:portalchange', refreshPortalColors);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      motionQuery.removeEventListener('change', handleMotionChange);
    }
  };
}
