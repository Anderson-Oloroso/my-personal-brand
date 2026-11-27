/* ==========================================================================
   MOTOR GRÁFICO <CANVAS> 60 FPS — PERSPECTIVA INFINITA + CUBO CON FÍSICAS
   ========================================================================== */

const TAU = Math.PI * 2;
const HALF_PI = Math.PI / 2;

// Opacidades controladas (0.22 - 0.32) para garantizar legibilidad del CV
const ALPHA_GRID = 0.16;
const ALPHA_OBSTACLES = 0.24;
const ALPHA_CUBE = 0.29;
const ALPHA_TRAIL = 0.26;
const ALPHA_PARTICLES = 0.25;

function parseRgbCssVar(varName, fallback) {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
  if (!raw) return fallback;
  const parts = raw.split(',').map((n) => Number.parseInt(n.trim(), 10));
  if (parts.length === 3 && parts.every((n) => Number.isFinite(n))) {
    return parts;
  }
  return fallback;
}

function lerp(start, end, factor) {
  return start + (end - start) * factor;
}

function rgba(rgb, alpha) {
  return `rgba(${Math.round(rgb[0])}, ${Math.round(rgb[1])}, ${Math.round(rgb[2])}, ${alpha.toFixed(3)})`;
}

export function initCanvasWorld(canvasEl) {
  if (!canvasEl) return null;
  const ctx = canvasEl.getContext('2d', { alpha: true });
  if (!ctx) return null;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let width = window.innerWidth;
  let height = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  // Colores dinámicos sincronizados con el portal activo
  let primaryRgb = parseRgbCssVar('--accent-primary-rgb', [0, 240, 255]);
  let secondaryRgb = parseRgbCssVar('--accent-secondary-rgb', [0, 102, 255]);
  let targetPrimaryRgb = [...primaryRgb];
  let targetSecondaryRgb = [...secondaryRgb];

  function refreshPortalColors() {
    targetPrimaryRgb = parseRgbCssVar('--accent-primary-rgb', [0, 240, 255]);
    targetSecondaryRgb = parseRgbCssVar('--accent-secondary-rgb', [0, 102, 255]);
  }

  // Estado interactivo de cursor y scroll
  const pointer = {
    normX: 0,
    normY: 0,
    smoothX: 0,
    smoothY: 0,
    active: false
  };

  let lastScrollY = window.scrollY;
  let scrollBoost = 0;

  // Estado del mundo y horizonte
  const BASE_SPEED = 290; // px/s
  let worldScrollOffset = 0;
  let gridPhase = 0;

  // Estado físico del cubo geométrico
  const cube = {
    size: 34,
    x: 0,
    yOffset: 0, // altura positiva sobre la línea de horizonte
    vy: 0,
    gravity: 2450,
    jumpVelocity: 840,
    onGround: true,
    angle: 0,
    targetAngle: 0,
    rotationRate: 0,
    jumps: 0
  };

  // Estela luminosa y chispas
  const trail = [];
  const sparks = [];
  const obstacles = [];
  let spawnTimer = 0.9;

  // Partículas flotantes ambientales
  const PARTICLE_COUNT = prefersReducedMotion ? 16 : 40;
  const particles = Array.from({ length: PARTICLE_COUNT }, () => createParticle(true));

  function createParticle(randomY = false) {
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * (height * 0.72) : height * 0.72,
      vx: (Math.random() - 0.5) * 18,
      vy: -10 - Math.random() * 24,
      size: 1.5 + Math.random() * 2.5,
      alpha: 0.35 + Math.random() * 0.65,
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
      sparks.push({
        x,
        y,
        vx: -80 - Math.random() * 140 + (Math.random() - 0.5) * 90,
        vy: (-40 - Math.random() * 160) * upwardBias,
        life: 0.25 + Math.random() * 0.3,
        maxLife: 0.55,
        size: 1.8 + Math.random() * 2.4
      });
    }
  }

  function triggerJump(currentSpeed) {
    if (!cube.onGround) return;
    cube.onGround = false;
    cube.vy = cube.jumpVelocity;
    const airTime = (2 * cube.jumpVelocity) / cube.gravity;
    cube.targetAngle = cube.angle + HALF_PI;
    cube.rotationRate = HALF_PI / airTime;
    cube.jumps += 1;
    emitSparks(cube.x, getHorizonY(), 6, 0.85);
    void currentSpeed;
  }

  function spawnObstacle() {
    const cluster = Math.random() < 0.28 ? 2 : 1;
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
    // Suavizado de color entre portales
    const colorLerp = Math.min(1, dt * 4.5);
    for (let i = 0; i < 3; i += 1) {
      primaryRgb[i] = lerp(primaryRgb[i], targetPrimaryRgb[i], colorLerp);
      secondaryRgb[i] = lerp(secondaryRgb[i], targetSecondaryRgb[i], colorLerp);
    }

    // Suavizado del cursor
    pointer.smoothX = lerp(pointer.smoothX, pointer.normX, Math.min(1, dt * 6));
    pointer.smoothY = lerp(pointer.smoothY, pointer.normY, Math.min(1, dt * 6));

    // Decaimiento suave del impulso por scroll
    scrollBoost = Math.max(0, scrollBoost - dt * 260);
    const speed = prefersReducedMotion ? 70 : BASE_SPEED + scrollBoost;

    worldScrollOffset += speed * dt;
    gridPhase = (gridPhase + (speed / 280) * dt) % 1;

    // Partículas ambientales superiores
    const horizonY = getHorizonY();
    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      p.phase += dt * 1.4;
      p.x += (p.vx - speed * 0.04 + pointer.smoothX * 14) * dt;
      p.y += p.vy * dt;

      if (p.y < -12 || p.x < -20 || p.x > width + 20) {
        p.x = Math.random() * width;
        p.y = horizonY - 8 - Math.random() * 30;
        p.vy = -12 - Math.random() * 24;
      }
    }

    if (prefersReducedMotion) return;

    // Spawning de obstáculos wireframe
    spawnTimer -= dt * (speed / BASE_SPEED);
    if (spawnTimer <= 0) {
      spawnObstacle();
      spawnTimer = 1.35 + Math.random() * 1.15;
    }

    // Movimiento de obstáculos y detección predictiva para salto automático
    const airTime = (2 * cube.jumpVelocity) / cube.gravity;
    const jumpSpan = speed * airTime;
    let shouldAutoJump = false;

    for (let i = obstacles.length - 1; i >= 0; i -= 1) {
      const obs = obstacles[i];
      obs.x -= speed * dt;

      const obsCenter = obs.x + obs.totalWidth * 0.5;
      const distanceAhead = obsCenter - cube.x;
      if (cube.onGround && distanceAhead > 16 && distanceAhead <= jumpSpan * 0.48) {
        shouldAutoJump = true;
      }

      if (obs.x + obs.totalWidth < -80) {
        obstacles.splice(i, 1);
      }
    }

    if (shouldAutoJump) {
      triggerJump(speed);
    }

    // Física parabólica del cubo
    if (!cube.onGround) {
      cube.yOffset += cube.vy * dt;
      cube.vy -= cube.gravity * dt;
      cube.angle = Math.min(cube.targetAngle, cube.angle + cube.rotationRate * dt);

      if (cube.yOffset <= 0) {
        cube.yOffset = 0;
        cube.vy = 0;
        cube.onGround = true;
        cube.angle = Math.round(cube.angle / HALF_PI) * HALF_PI;
        emitSparks(cube.x, horizonY, 5, 0.7);
      }
    }

    // Estela luminosa detrás del cubo
    const cubeCenterY = horizonY - cube.size * 0.5 - cube.yOffset;
    trail.push({
      x: cube.x,
      y: cubeCenterY,
      size: cube.size * 0.58,
      angle: cube.angle,
      life: 1
    });

    for (let i = trail.length - 1; i >= 0; i -= 1) {
      const seg = trail[i];
      seg.x -= speed * dt;
      seg.life -= dt * 3.1;
      if (seg.life <= 0) {
        trail.splice(i, 1);
      }
    }

    // Chispas de aterrizaje y salto
    for (let i = sparks.length - 1; i >= 0; i -= 1) {
      const s = sparks[i];
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vy += 480 * dt;
      s.life -= dt;
      if (s.life <= 0) {
        sparks.splice(i, 1);
      }
    }
  }

  function drawPerspectiveGrid(horizonY) {
    const vanishX = width * 0.5 + pointer.smoothX * 65;
    const floorHeight = height - horizonY;
    if (floorHeight <= 10) return;

    // Resplandor sutil en el horizonte
    const glowGrad = ctx.createRadialGradient(vanishX, horizonY, 10, vanishX, horizonY, Math.max(width * 0.55, 380));
    glowGrad.addColorStop(0, rgba(primaryRgb, 0.12));
    glowGrad.addColorStop(0.5, rgba(secondaryRgb, 0.06));
    glowGrad.addColorStop(1, 'rgba(6, 8, 15, 0)');
    ctx.fillStyle = glowGrad;
    ctx.fillRect(0, horizonY - 140, width, floorHeight + 140);

    // Líneas verticales convergentes en perspectiva
    ctx.lineWidth = 1;
    ctx.strokeStyle = rgba(primaryRgb, ALPHA_GRID);
    ctx.beginPath();
    const columns = 18;
    for (let i = -columns; i <= columns; i += 1) {
      const bottomX = vanishX + i * (width / 10);
      const topX = vanishX + i * 24;
      ctx.moveTo(topX, horizonY);
      ctx.lineTo(bottomX, height + 2);
    }
    ctx.stroke();

    // Líneas horizontales con espaciado exponencial
    const rows = 11;
    ctx.beginPath();
    for (let r = 0; r < rows; r += 1) {
      const t = (r + gridPhase) / rows;
      const depth = t * t;
      const y = horizonY + depth * floorHeight;
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
    }
    ctx.stroke();

    // Línea principal de pista/horizonte
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = rgba(primaryRgb, 0.28);
    ctx.beginPath();
    ctx.moveTo(0, horizonY);
    ctx.lineTo(width, horizonY);
    ctx.stroke();
  }

  function drawParticles() {
    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      const twinkle = 0.6 + 0.4 * Math.sin(p.phase);
      const color = i % 3 === 0 ? secondaryRgb : primaryRgb;
      ctx.fillStyle = rgba(color, ALPHA_PARTICLES * p.alpha * twinkle);
      ctx.fillRect(p.x, p.y, p.size, p.size);
    }
  }

  function drawObstacles(horizonY) {
    if (prefersReducedMotion) return;
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = rgba(secondaryRgb, ALPHA_OBSTACLES);
    ctx.fillStyle = rgba(secondaryRgb, 0.05);

    for (let i = 0; i < obstacles.length; i += 1) {
      const obs = obstacles[i];
      for (let k = 0; k < obs.count; k += 1) {
        const left = obs.x + k * obs.spikeWidth;
        const mid = left + obs.spikeWidth * 0.5;
        const right = left + obs.spikeWidth;
        const top = horizonY - obs.spikeHeight;

        ctx.beginPath();
        ctx.moveTo(left, horizonY);
        ctx.lineTo(mid, top);
        ctx.lineTo(right, horizonY);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Trazo interior wireframe minimalista
        ctx.beginPath();
        ctx.moveTo(mid, top + 6);
        ctx.lineTo(mid, horizonY);
        ctx.stroke();
      }
    }
  }

  function drawCubeAndTrail(horizonY) {
    if (prefersReducedMotion) return;

    // Estela luminosa geométrica
    if (trail.length > 1) {
      ctx.beginPath();
      for (let i = 0; i < trail.length; i += 1) {
        const seg = trail[i];
        if (i === 0) ctx.moveTo(seg.x, seg.y);
        else ctx.lineTo(seg.x, seg.y);
      }
      ctx.strokeStyle = rgba(primaryRgb, ALPHA_TRAIL * 0.65);
      ctx.lineWidth = 3;
      ctx.stroke();

      for (let i = 0; i < trail.length; i += 3) {
        const seg = trail[i];
        const half = seg.size * 0.5 * seg.life;
        ctx.save();
        ctx.translate(seg.x, seg.y);
        ctx.rotate(seg.angle);
        ctx.strokeStyle = rgba(primaryRgb, ALPHA_TRAIL * seg.life * 0.55);
        ctx.lineWidth = 1;
        ctx.strokeRect(-half, -half, half * 2, half * 2);
        ctx.restore();
      }
    }

    // Chispas de salto/aterrizaje
    for (let i = 0; i < sparks.length; i += 1) {
      const s = sparks[i];
      const alpha = Math.max(0, s.life / s.maxLife) * ALPHA_CUBE;
      ctx.fillStyle = rgba(primaryRgb, alpha);
      ctx.fillRect(s.x, s.y, s.size, s.size);
    }

    // Cubo geométrico principal (opacidad controlada 0.22 - 0.32)
    const half = cube.size * 0.5;
    const centerY = horizonY - half - cube.yOffset;

    ctx.save();
    ctx.translate(cube.x, centerY);
    ctx.rotate(cube.angle);

    // Relleno sutil traslúcido
    ctx.fillStyle = rgba(primaryRgb, 0.08);
    ctx.fillRect(-half, -half, cube.size, cube.size);

    // Contorno neón exterior
    ctx.lineWidth = 2;
    ctx.strokeStyle = rgba(primaryRgb, ALPHA_CUBE);
    ctx.strokeRect(-half, -half, cube.size, cube.size);

    // Núcleo geométrico interior minimalista
    const inner = cube.size * 0.24;
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = rgba(secondaryRgb, ALPHA_CUBE);
    ctx.strokeRect(-inner, -inner, inner * 2, inner * 2);

    ctx.fillStyle = rgba(primaryRgb, ALPHA_CUBE);
    ctx.fillRect(-3, -3, 6, 6);

    ctx.restore();
  }

  function render() {
    ctx.clearRect(0, 0, width, height);
    const horizonY = getHorizonY();
    drawPerspectiveGrid(horizonY);
    drawParticles();
    drawObstacles(horizonY);
    drawCubeAndTrail(horizonY);
  }

  // Bucle principal a 60 FPS + telemetría de rendimiento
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
      trail: ALPHA_TRAIL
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
    const dt = Math.min(rawDt, 0.05);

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
    window.__CYBER_CANVAS_STATS__.cube = {
      onGround: cube.onGround,
      jumps: cube.jumps,
      yOffset: Math.round(cube.yOffset),
      angleDeg: Math.round((cube.angle * 180) / Math.PI) % 360
    };

    rafId = window.requestAnimationFrame(loop);
  }

  // Listeners de interacción y ciclo de vida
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
    } else {
      running = true;
      lastTimestamp = performance.now();
      rafId = window.requestAnimationFrame(loop);
    }
  }

  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('pointermove', handlePointerMove, { passive: true });
  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('brand:portalchange', refreshPortalColors);
  document.addEventListener('visibilitychange', handleVisibilityChange);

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
    }
  };
}
