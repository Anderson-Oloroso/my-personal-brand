/* ==========================================================================
   DATAFLOW WAVE LAYER — ESPECTRO TELEMÉTRICO UNIFICADO DE ALTO RENDIMIENTO
   ========================================================================== */

const TAU = Math.PI * 2;
const STEPS = 64;
const DEFAULT_PRIMARY = [245, 158, 11];
const DEFAULT_SECONDARY = [251, 113, 133];
const WHITE_RGB = [250, 243, 236];

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function mixRgb(a, b, t) {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
}

function rgba(rgb, alpha) {
  return `rgba(${Math.round(rgb[0])}, ${Math.round(rgb[1])}, ${Math.round(rgb[2])}, ${alpha.toFixed(3)})`;
}

export function createDataFlowLayer() {
  let primaryRgb = [...DEFAULT_PRIMARY];
  let secondaryRgb = [...DEFAULT_SECONDARY];

  const pointer = {
    x: 0.5,
    active: false,
    strength: 0
  };

  let time = 0;

  // Pre-allocated coordinate buffers (zero per-frame array allocations)
  const xs = new Float32Array(STEPS + 1);
  const ys = new Float32Array(STEPS + 1);
  const envelopeWeights = new Float32Array(STEPS + 1);
  for (let i = 0; i <= STEPS; i += 1) {
    envelopeWeights[i] = 0.25 + 0.75 * Math.sin((Math.PI * i) / STEPS);
  }

  let cachedWidth = 0;
  let cachedHeight = 0;
  let cachedColorKey = '';
  const cachedGradients = [null, null, null];

  const harmonics = [
    {
      ampRatio: 0.11,
      freq1: 2.1,
      freq2: 4.3,
      speed1: 0.85,
      speed2: -1.15,
      phase: 0.6,
      fillAlphaTop: 0.045,
      strokeAlpha: 0.11,
      lineWidth: 1.0,
      colorMix: 0.92
    },
    {
      ampRatio: 0.14,
      freq1: 3.1,
      freq2: 5.7,
      speed1: -1.1,
      speed2: 1.55,
      phase: 2.1,
      fillAlphaTop: 0.06,
      strokeAlpha: 0.15,
      lineWidth: 1.2,
      colorMix: 0.48
    },
    {
      ampRatio: 0.18,
      freq1: 2.6,
      freq2: 6.4,
      speed1: 1.45,
      speed2: -2.05,
      phase: 0.0,
      fillAlphaTop: 0.085,
      strokeAlpha: 0.24,
      lineWidth: 1.5,
      colorMix: 0.0
    }
  ];

  const dataPulses = [
    { u: 0.12, speed: 0.24, size: 4.2, tail: 0.09 },
    { u: 0.46, speed: 0.31, size: 5.0, tail: 0.11 },
    { u: 0.78, speed: 0.21, size: 3.8, tail: 0.08 },
    { u: 0.31, speed: -0.17, size: 3.5, tail: 0.07 }
  ];

  function ensureLayoutCache(ctx, width, height, baselineY) {
    if (width !== cachedWidth) {
      cachedWidth = width;
      for (let i = 0; i <= STEPS; i += 1) {
        xs[i] = (i / STEPS) * width;
      }
    }

    const key = `${Math.round(primaryRgb[0])},${Math.round(primaryRgb[1])},${Math.round(primaryRgb[2])}|${Math.round(secondaryRgb[0])},${Math.round(secondaryRgb[1])},${Math.round(secondaryRgb[2])}`;
    if (height !== cachedHeight || key !== cachedColorKey) {
      cachedHeight = height;
      cachedColorKey = key;
      const gradTop = baselineY - height * 0.34;
      for (let h = 0; h < harmonics.length; h += 1) {
        const wave = harmonics[h];
        const color = mixRgb(primaryRgb, secondaryRgb, wave.colorMix);
        const grad = ctx.createLinearGradient(0, gradTop, 0, height);
        grad.addColorStop(0, rgba(color, wave.fillAlphaTop));
        grad.addColorStop(0.58, rgba(color, wave.fillAlphaTop * 0.28));
        grad.addColorStop(1, rgba(color, 0));
        cachedGradients[h] = grad;
      }
    }
  }

  function evaluateWaveY(wave, u, height, baselineY, envWeight) {
    const envelope = envWeight ?? (0.25 + 0.75 * Math.sin(Math.PI * u));
    const amp = height * wave.ampRatio * envelope;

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

  function drawTelemetryGrid(ctx, width, height, baselineY) {
    const hairlines = [-0.28, -0.14, 0.14, 0.28];
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.075)';
    ctx.beginPath();
    for (let i = 0; i < hairlines.length; i += 1) {
      const y = Math.round(baselineY + height * hairlines[i]) + 0.5;
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
    }
    ctx.stroke();

    const centerY = Math.round(baselineY) + 0.5;
    const tickCount = Math.max(8, Math.floor(width / 42));
    ctx.strokeStyle = rgba(primaryRgb, 0.15);
    ctx.beginPath();
    ctx.moveTo(0, centerY);
    ctx.lineTo(width, centerY);
    for (let i = 1; i < tickCount; i += 1) {
      const x = Math.round((i / tickCount) * width) + 0.5;
      const tickHalf = i % 4 === 0 ? 5 : 2.5;
      ctx.moveTo(x, baselineY - tickHalf);
      ctx.lineTo(x, baselineY + tickHalf);
    }
    ctx.stroke();
  }

  function drawHarmonicWave(ctx, waveIndex, wave, width, height, baselineY) {
    for (let i = 0; i <= STEPS; i += 1) {
      const u = i / STEPS;
      ys[i] = evaluateWaveY(wave, u, height, baselineY, envelopeWeights[i]);
    }

    const color = mixRgb(primaryRgb, secondaryRgb, wave.colorMix);

    ctx.beginPath();
    ctx.moveTo(0, height);
    for (let i = 0; i <= STEPS; i += 1) {
      ctx.lineTo(xs[i], ys[i]);
    }
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fillStyle = cachedGradients[waveIndex];
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(xs[0], ys[0]);
    for (let i = 1; i <= STEPS; i += 1) {
      ctx.lineTo(xs[i], ys[i]);
    }
    ctx.strokeStyle = rgba(color, wave.strokeAlpha);
    ctx.lineWidth = wave.lineWidth;
    ctx.stroke();
  }

  function drawCrestPulses(ctx, primaryWave, width, height, baselineY) {
    const tailSegments = 3;
    for (let i = 0; i < dataPulses.length; i += 1) {
      const p = dataPulses[i];
      const dir = Math.sign(p.speed) || 1;
      const pulseColor = i === 1 ? WHITE_RGB : i % 2 === 0 ? primaryRgb : secondaryRgb;

      for (let s = 0; s < tailSegments; s += 1) {
        const t0 = s / tailSegments;
        const t1 = (s + 1) / tailSegments;
        const u0 = p.u - dir * p.tail * t0;
        const u1 = p.u - dir * p.tail * t1;
        if (u0 < 0 || u0 > 1 || u1 < 0 || u1 > 1) continue;

        ctx.strokeStyle = rgba(primaryRgb, (1 - t0) * 0.65);
        ctx.lineWidth = Math.max(1, 2.8 * (1 - t0));
        ctx.beginPath();
        ctx.moveTo(u0 * width, evaluateWaveY(primaryWave, u0, height, baselineY));
        ctx.lineTo(u1 * width, evaluateWaveY(primaryWave, u1, height, baselineY));
        ctx.stroke();
      }

      const px = p.u * width;
      const py = evaluateWaveY(primaryWave, p.u, height, baselineY);

      ctx.fillStyle = rgba(pulseColor, 0.24);
      ctx.beginPath();
      ctx.arc(px, py, p.size * 2.8, 0, TAU);
      ctx.fill();

      ctx.fillStyle = rgba(pulseColor, 0.58);
      ctx.beginPath();
      ctx.arc(px, py, p.size * 1.45, 0, TAU);
      ctx.fill();

      ctx.fillStyle = rgba(WHITE_RGB, 0.92);
      ctx.beginPath();
      ctx.arc(px, py, p.size * 0.62, 0, TAU);
      ctx.fill();
    }
  }

  return {
    setColors(nextPrimary, nextSecondary) {
      primaryRgb = nextPrimary;
      secondaryRgb = nextSecondary;
    },

    setPointer(normX, active) {
      pointer.active = active;
      pointer.x = Math.max(0, Math.min(1, normX * 0.5 + 0.5));
    },

    step(dt, reducedMotion = false) {
      if (reducedMotion) return;
      time += dt;
      const targetStrength = pointer.active ? 1 : 0;
      pointer.strength = lerp(pointer.strength, targetStrength, Math.min(1, dt * 6));

      for (let i = 0; i < dataPulses.length; i += 1) {
        const p = dataPulses[i];
        p.u += p.speed * dt;
        if (p.u > 1.08) p.u = -0.08;
        else if (p.u < -0.08) p.u = 1.08;
      }
    },

    render(ctx, width, height) {
      if (!ctx || width <= 0 || height <= 0) return;
      const baselineY = height * 0.56;
      ensureLayoutCache(ctx, width, height, baselineY);

      ctx.save();
      ctx.globalAlpha = 0.30;
      drawTelemetryGrid(ctx, width, height, baselineY);

      for (let i = 0; i < harmonics.length; i += 1) {
        drawHarmonicWave(ctx, i, harmonics[i], width, height, baselineY);
      }

      drawCrestPulses(ctx, harmonics[harmonics.length - 1], width, height, baselineY);
      ctx.restore();
    }
  };
}
