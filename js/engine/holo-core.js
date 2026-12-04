/* ==========================================================================
   HOLO CORE ENGINE — 3D VOLUMETRIC CRYSTAL & GYROSCOPE
   ========================================================================== */

const TAU = Math.PI * 2;
const PHI = (1 + Math.sqrt(5)) / 2;

const CYAN_RGB = [245, 158, 11];
const VIOLET_RGB = [251, 113, 133];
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

function normalizeVec(v) {
  const len = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / len, v[1] / len, v[2] / len];
}

function makeRotator(rx, ry, rz) {
  const cx = Math.cos(rx);
  const sx = Math.sin(rx);
  const cy = Math.cos(ry);
  const sy = Math.sin(ry);
  const cz = Math.cos(rz);
  const sz = Math.sin(rz);

  return function rotateVec(p, scale = 1) {
    const x0 = p[0];
    let y = p[1];
    let z = p[2];

    const y1 = y * cx - z * sx;
    const z1 = y * sx + z * cx;
    y = y1;
    z = z1;

    const x2 = x0 * cy + z * sy;
    const z2 = -x0 * sy + z * cy;
    z = z2;

    const x3 = x2 * cz - y * sz;
    const y3 = x2 * sz + y * cz;
    return [x3 * scale, y3 * scale, z * scale];
  };
}

// Build normalized 3D icosahedron (12 vertices, 20 triangular faces, 30 unique edges)
function createIcosahedronGeometry() {
  const rawVerts = [
    [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0],
    [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI],
    [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1]
  ];
  const vertices = rawVerts.map(normalizeVec);

  const faces = [
    [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
    [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
    [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]
  ];

  // Ensure outward-facing winding order
  for (let i = 0; i < faces.length; i += 1) {
    const [a, b, c] = faces[i];
    const va = vertices[a];
    const vb = vertices[b];
    const vc = vertices[c];
    const ux = vb[0] - va[0];
    const uy = vb[1] - va[1];
    const uz = vb[2] - va[2];
    const vx = vc[0] - va[0];
    const vy = vc[1] - va[1];
    const vz = vc[2] - va[2];
    const nx = uy * vz - uz * vy;
    const ny = uz * vx - ux * vz;
    const nz = ux * vy - uy * vx;
    const cx = (va[0] + vb[0] + vc[0]) / 3;
    const cy = (va[1] + vb[1] + vc[1]) / 3;
    const cz = (va[2] + vb[2] + vc[2]) / 3;
    if (nx * cx + ny * cy + nz * cz < 0) {
      faces[i] = [a, c, b];
    }
  }

  // Deduplicate edges and track adjacent faces for Fresnel silhouette intensity
  const edgeMap = new Map();
  faces.forEach((face, faceIndex) => {
    for (let i = 0; i < 3; i += 1) {
      const u = face[i];
      const v = face[(i + 1) % 3];
      const key = u < v ? `${u}-${v}` : `${v}-${u}`;
      if (!edgeMap.has(key)) {
        edgeMap.set(key, { a: u, b: v, faces: [faceIndex] });
      } else {
        edgeMap.get(key).faces.push(faceIndex);
      }
    }
  });

  return {
    vertices,
    faces,
    edges: Array.from(edgeMap.values())
  };
}

// Inner octahedron plasma cage
function createOctahedronGeometry() {
  const vertices = [
    [0, 1, 0], [0, -1, 0],
    [1, 0, 0], [-1, 0, 0],
    [0, 0, 1], [0, 0, -1]
  ];
  const edges = [
    [0, 2], [0, 3], [0, 4], [0, 5],
    [1, 2], [1, 3], [1, 4], [1, 5],
    [2, 4], [4, 3], [3, 5], [5, 2]
  ];
  return { vertices, edges };
}

export function initHoloCore(canvasEl, coordsEl) {
  if (!canvasEl) return null;
  const ctx = canvasEl.getContext('2d', { alpha: true });
  if (!ctx) return null;

  const icosa = createIcosahedronGeometry();
  const octa = createOctahedronGeometry();

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let prefersReducedMotion = motionQuery.matches;

  let width = 320;
  let height = 320;
  let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  let pointerTargetRect = null;

  let cacheAmbientKey = '';
  let cachedAmbientGrad = null;
  let cacheFloorKey = '';
  let cachedFloorGrad = null;
  let cachePlasmaKey = '';
  let cachedPlasmaGrad = null;

  let primaryRgb = parseRgbCssVar('--accent-primary-rgb', CYAN_RGB);
  let secondaryRgb = parseRgbCssVar('--accent-secondary-rgb', VIOLET_RGB);
  let targetPrimaryRgb = [...primaryRgb];
  let targetSecondaryRgb = [...VIOLET_RGB];

  function refreshPortalColors() {
    targetPrimaryRgb = mixRgb(
      parseRgbCssVar('--accent-primary-rgb', CYAN_RGB),
      CYAN_RGB,
      0.25
    );
    const cssSecondary = parseRgbCssVar('--accent-secondary-rgb', VIOLET_RGB);
    const isHero = document.documentElement.dataset.portal === 'hero';
    targetSecondaryRgb = isHero
      ? mixRgb(cssSecondary, VIOLET_RGB, 0.75)
      : mixRgb(cssSecondary, VIOLET_RGB, 0.3);
  }

  refreshPortalColors();
  primaryRgb = [...targetPrimaryRgb];
  secondaryRgb = [...targetSecondaryRgb];

  const pointer = {
    x: 0,
    y: 0,
    smoothX: 0,
    smoothY: 0,
    inside: false,
    dragging: false,
    lastClientX: 0,
    lastClientY: 0,
    dragVelX: 0,
    dragVelY: 0
  };

  let spinY = 0.45;
  let spinX = 0.28;
  let elapsed = 0;

  function formatCoords(nx, ny) {
    const sx = nx >= 0 ? `+${nx.toFixed(2)}` : nx.toFixed(2);
    const sy = ny >= 0 ? `+${ny.toFixed(2)}` : ny.toFixed(2);
    return `X: ${sx} | Y: ${sy}`;
  }

  if (coordsEl) {
    coordsEl.textContent = formatCoords(0, 0);
  }

  function resize() {
    const rect = canvasEl.getBoundingClientRect();
    width = Math.max(1, Math.round(rect.width || canvasEl.clientWidth || 300));
    height = Math.max(1, Math.round(rect.height || canvasEl.clientHeight || 300));
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    pointerTargetRect = pointerTarget.getBoundingClientRect();

    canvasEl.width = Math.floor(width * dpr);
    canvasEl.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  const orbitalRings = [
    {
      radiusScale: 1.46,
      tiltX: 1.14,
      tiltY: 0.25,
      tiltZ: -0.42,
      speed: 0.92,
      beadCount: 2,
      samples: 48,
      useSecondary: false
    },
    {
      radiusScale: 1.62,
      tiltX: -0.98,
      tiltY: -0.32,
      tiltZ: 0.56,
      speed: -0.74,
      beadCount: 2,
      samples: 48,
      useSecondary: true
    }
  ];

  function projectPoint(pt, centerX, centerY, fov) {
    const scale = fov / Math.max(fov - pt[2], 60);
    return {
      x: centerX + pt[0] * scale,
      y: centerY + pt[1] * scale,
      z: pt[2],
      scale
    };
  }

  function buildOrbitalSegments(ring, centerX, centerY, baseRadius, fov) {
    const r = baseRadius * ring.radiusScale;
    const pts = [];
    const rotateVec = makeRotator(
      ring.tiltX + pointer.smoothY * 0.14,
      ring.tiltY + pointer.smoothX * 0.16,
      ring.tiltZ
    );

    for (let i = 0; i <= ring.samples; i += 1) {
      const a = (i / ring.samples) * TAU;
      const world = rotateVec([Math.cos(a) * r, Math.sin(a) * r, 0]);
      pts.push(projectPoint(world, centerX, centerY, fov));
    }

    const beads = [];
    const trailSteps = 6;
    for (let b = 0; b < ring.beadCount; b += 1) {
      const phase = elapsed * ring.speed + (b * TAU) / ring.beadCount;
      const trailPoints = [];
      for (let s = 0; s < trailSteps; s += 1) {
        const ta = phase - s * 0.08 * Math.sign(ring.speed);
        const world = rotateVec([Math.cos(ta) * r, Math.sin(ta) * r, 0]);
        trailPoints.push(projectPoint(world, centerX, centerY, fov));
      }
      beads.push({
        head: trailPoints[0],
        trail: trailPoints
      });
    }

    return { pts, beads, color: ring.useSecondary ? secondaryRgb : primaryRgb };
  }

  function drawOrbitalLayer(ringData, isFrontPass) {
    const { pts, beads, color } = ringData;

    ctx.lineWidth = isFrontPass ? 1.5 : 1.0;
    ctx.strokeStyle = rgba(color, isFrontPass ? 0.48 : 0.18);
    ctx.beginPath();
    for (let i = 0; i < pts.length - 1; i += 1) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const avgZ = (p0.z + p1.z) * 0.5;
      if ((isFrontPass && avgZ < 0) || (!isFrontPass && avgZ >= 0)) continue;
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
    }
    ctx.stroke();

    for (let b = 0; b < beads.length; b += 1) {
      const bead = beads[b];
      const inFront = bead.head.z >= 0;
      if (inFront !== isFrontPass) continue;

      // Tapered 2-part comet trail along 3D ellipse
      const trail = bead.trail;
      const midIdx = Math.floor((trail.length - 1) * 0.5);
      ctx.strokeStyle = rgba(color, isFrontPass ? 0.34 : 0.15);
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(trail[midIdx].x, trail[midIdx].y);
      for (let s = midIdx + 1; s < trail.length; s += 1) {
        ctx.lineTo(trail[s].x, trail[s].y);
      }
      ctx.stroke();

      ctx.strokeStyle = rgba(color, isFrontPass ? 0.72 : 0.3);
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(trail[0].x, trail[0].y);
      for (let s = 1; s <= midIdx; s += 1) {
        ctx.lineTo(trail[s].x, trail[s].y);
      }
      ctx.stroke();

      // Luminous energy bead (concentric arcs — zero radialGradient allocation)
      const glowRadius = 8.5 * bead.head.scale;
      ctx.fillStyle = rgba(color, isFrontPass ? 0.26 : 0.12);
      ctx.beginPath();
      ctx.arc(bead.head.x, bead.head.y, glowRadius, 0, TAU);
      ctx.fill();

      ctx.fillStyle = rgba(color, isFrontPass ? 0.65 : 0.28);
      ctx.beginPath();
      ctx.arc(bead.head.x, bead.head.y, glowRadius * 0.52, 0, TAU);
      ctx.fill();

      ctx.fillStyle = rgba(WHITE_RGB, isFrontPass ? 0.95 : 0.45);
      ctx.beginPath();
      ctx.arc(bead.head.x, bead.head.y, 2.3 * bead.head.scale, 0, TAU);
      ctx.fill();
    }
  }

  function drawFloorProjection(centerX, floorY, radius, pulse, colorKey) {
    const rx = radius * (1.28 + pulse * 0.08);
    const ry = rx * 0.25;
    const shiftX = pointer.smoothX * 8;
    const floorKey = `${colorKey}|${Math.round(radius)}`;

    if (!cachedFloorGrad || cacheFloorKey !== floorKey) {
      cacheFloorKey = floorKey;
      cachedFloorGrad = ctx.createRadialGradient(0, 0, 2, 0, 0, radius * 1.48);
      cachedFloorGrad.addColorStop(0, rgba(primaryRgb, 0.28));
      cachedFloorGrad.addColorStop(0.45, rgba(secondaryRgb, 0.14));
      cachedFloorGrad.addColorStop(1, 'rgba(20, 16, 14, 0)');
    }

    ctx.save();
    ctx.translate(centerX + shiftX, floorY);
    ctx.scale(1, 0.26);
    ctx.fillStyle = cachedFloorGrad;
    ctx.beginPath();
    ctx.arc(0, 0, rx * 1.15, 0, TAU);
    ctx.fill();
    ctx.restore();

    // Concentric holographic floor rings
    for (let i = 0; i < 2; i += 1) {
      const ringScale = i === 0 ? 1 : 0.62;
      const ringColor = i === 0 ? primaryRgb : secondaryRgb;
      ctx.strokeStyle = rgba(ringColor, (i === 0 ? 0.34 : 0.42) + pulse * 0.12);
      ctx.lineWidth = i === 0 ? 1.1 : 1.3;
      ctx.beginPath();
      ctx.ellipse(centerX + shiftX, floorY, rx * ringScale, ry * ringScale, 0, 0, TAU);
      ctx.stroke();
    }
  }

  function drawInnerPlasmaCore(centerX, centerY, radius, fov, pulse, colorKey) {
    const coreRadius = radius * (0.34 + pulse * 0.05);
    const plasmaKey = `${colorKey}|${Math.round(centerX)}|${Math.round(centerY)}|${Math.round(radius)}`;
    if (!cachedPlasmaGrad || cachePlasmaKey !== plasmaKey) {
      cachePlasmaKey = plasmaKey;
      cachedPlasmaGrad = ctx.createRadialGradient(
        centerX,
        centerY,
        1,
        centerX,
        centerY,
        radius * 0.72
      );
      cachedPlasmaGrad.addColorStop(0, rgba(WHITE_RGB, 0.92));
      cachedPlasmaGrad.addColorStop(0.28, rgba(primaryRgb, 0.78));
      cachedPlasmaGrad.addColorStop(0.62, rgba(secondaryRgb, 0.36));
      cachedPlasmaGrad.addColorStop(1, rgba(secondaryRgb, 0));
    }

    ctx.fillStyle = cachedPlasmaGrad;
    ctx.beginPath();
    ctx.arc(centerX, centerY, coreRadius * 1.9, 0, TAU);
    ctx.fill();

    // Counter-rotating inner octahedron wireframe
    const innerScale = radius * (0.44 + pulse * 0.03);
    const rotateInner = makeRotator(-spinX * 1.25, -spinY * 1.55, elapsed * 0.35);
    const projected = octa.vertices.map((v) =>
      projectPoint(rotateInner(v, innerScale), centerX, centerY, fov)
    );

    ctx.lineWidth = 1.15;
    ctx.strokeStyle = rgba(WHITE_RGB, 0.55);
    ctx.beginPath();
    for (let i = 0; i < octa.edges.length; i += 1) {
      const [u, v] = octa.edges[i];
      ctx.moveTo(projected[u].x, projected[u].y);
      ctx.lineTo(projected[v].x, projected[v].y);
    }
    ctx.stroke();
  }

  function drawCrystalPass(projectedVerts, faceList, isFrontPass) {
    for (let i = 0; i < faceList.length; i += 1) {
      const f = faceList[i];
      if (f.isFront !== isFrontPass) continue;

      const p0 = projectedVerts[f.indices[0]];
      const p1 = projectedVerts[f.indices[1]];
      const p2 = projectedVerts[f.indices[2]];

      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.closePath();

      if (!isFrontPass) {
        // Translucent back-wall glass depth
        const backTint = mixRgb(secondaryRgb, [10, 14, 28], 0.65);
        ctx.fillStyle = rgba(backTint, 0.14);
        ctx.fill();
        ctx.strokeStyle = rgba(secondaryRgb, 0.18);
        ctx.lineWidth = 0.75;
        ctx.stroke();
      } else {
        // Volumetric shaded front facet with Blinn-Phong specular + Fresnel rim
        const baseTint = mixRgb(secondaryRgb, primaryRgb, 0.48 + f.diffuse * 0.35);
        const litTint = mixRgb(baseTint, WHITE_RGB, Math.min(0.85, f.specular * 0.9 + f.fresnel * 0.25));
        const alpha = 0.14 + f.diffuse * 0.12 + f.fresnel * 0.14 + f.specular * 0.24;

        ctx.fillStyle = rgba(litTint, Math.min(0.58, alpha));
        ctx.fill();
      }
    }
  }

  function drawFresnelEdges(projectedVerts, faceInfos) {
    for (let i = 0; i < icosa.edges.length; i += 1) {
      const edge = icosa.edges[i];
      const f0 = faceInfos[edge.faces[0]];
      const f1 = edge.faces[1] !== undefined ? faceInfos[edge.faces[1]] : f0;

      const hasFront = f0.isFront || f1.isFront;
      const isSilhouette = f0.isFront !== f1.isFront;
      const p0 = projectedVerts[edge.a];
      const p1 = projectedVerts[edge.b];

      const avgFresnel = (f0.fresnel + f1.fresnel) * 0.5;
      const edgeColor = isSilhouette
        ? primaryRgb
        : mixRgb(secondaryRgb, primaryRgb, 0.5 + avgFresnel * 0.45);

      const edgeAlpha = isSilhouette
        ? 0.88
        : hasFront
          ? 0.34 + avgFresnel * 0.38
          : 0.12;

      ctx.strokeStyle = rgba(edgeColor, Math.min(0.95, edgeAlpha));
      ctx.lineWidth = isSilhouette ? 1.75 : hasFront ? 1.15 : 0.7;
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.stroke();
    }
  }

  function render() {
    if (width <= 0 || height <= 0) return;
    ctx.clearRect(0, 0, width, height);

    const isWide = width >= 960;
    const minDim = Math.min(width, height);
    const centerX = isWide ? width * 0.74 : width * 0.5;
    const centerY = isWide ? height * 0.45 : height * 0.40;
    const radius = isWide ? Math.min(width * 0.19, height * 0.27) : minDim * 0.24;
    const fov = minDim * 2.1;
    const pulse = 0.5 + 0.5 * Math.sin(elapsed * 2.4);
    const colorKey = `${Math.round(primaryRgb[0])},${Math.round(primaryRgb[1])},${Math.round(primaryRgb[2])}|${Math.round(secondaryRgb[0])},${Math.round(secondaryRgb[1])},${Math.round(secondaryRgb[2])}`;

    ctx.save();
    ctx.globalAlpha = isWide ? 0.92 : 0.42;

    // Bounded subtle ambient aura behind crystal (cached)
    const ambientKey = `${colorKey}|${Math.round(centerX)}|${Math.round(centerY)}|${Math.round(radius)}`;
    if (!cachedAmbientGrad || cacheAmbientKey !== ambientKey) {
      cacheAmbientKey = ambientKey;
      cachedAmbientGrad = ctx.createRadialGradient(centerX, centerY, 4, centerX, centerY, radius * 2.0);
      cachedAmbientGrad.addColorStop(0, rgba(primaryRgb, 0.12));
      cachedAmbientGrad.addColorStop(0.5, rgba(secondaryRgb, 0.07));
      cachedAmbientGrad.addColorStop(1, 'rgba(20, 16, 14, 0)');
    }
    ctx.fillStyle = cachedAmbientGrad;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius * 2.0, 0, TAU);
    ctx.fill();

    // Floor reflection halo
    drawFloorProjection(centerX, centerY + radius * 1.48, radius, pulse, colorKey);

    // Transform crystal vertices with precomputed rotation trig
    const rotX = spinX + pointer.smoothY * 0.42;
    const rotY = spinY + pointer.smoothX * 0.52;
    const rotateCrystal = makeRotator(rotX, rotY, 0.18);

    const worldVerts = icosa.vertices.map((v) => rotateCrystal(v, radius));
    const projectedVerts = worldVerts.map((v) => projectPoint(v, centerX, centerY, fov));

    // Light direction responds interactively to pointer coordinates
    const lightDir = normalizeVec([
      pointer.smoothX * 0.9 + 0.35,
      pointer.smoothY * 0.85 - 0.55,
      0.88
    ]);
    const viewDir = [0, 0, 1];
    const halfVec = normalizeVec([
      lightDir[0] + viewDir[0],
      lightDir[1] + viewDir[1],
      lightDir[2] + viewDir[2]
    ]);

    const faceInfos = icosa.faces.map((indices) => {
      const va = worldVerts[indices[0]];
      const vb = worldVerts[indices[1]];
      const vc = worldVerts[indices[2]];

      const ux = vb[0] - va[0];
      const uy = vb[1] - va[1];
      const uz = vb[2] - va[2];
      const vx = vc[0] - va[0];
      const vy = vc[1] - va[1];
      const vz = vc[2] - va[2];

      const normal = normalizeVec([
        uy * vz - uz * vy,
        uz * vx - ux * vz,
        ux * vy - uy * vx
      ]);

      const avgZ = (va[2] + vb[2] + vc[2]) / 3;
      const ndotv = normal[2];
      const isFront = ndotv >= 0;
      const diffuse = Math.max(0, normal[0] * lightDir[0] + normal[1] * lightDir[1] + normal[2] * lightDir[2]);
      const ndoth = Math.max(0, normal[0] * halfVec[0] + normal[1] * halfVec[1] + normal[2] * halfVec[2]);
      const specular = Math.pow(ndoth, 24);
      const fresnel = Math.pow(1 - Math.min(1, Math.abs(ndotv)), 2.1);

      return {
        indices,
        avgZ,
        isFront,
        diffuse,
        specular,
        fresnel
      };
    });

    const sortedFaces = [...faceInfos].sort((a, b) => a.avgZ - b.avgZ);
    const ringDatas = orbitalRings.map((ring) =>
      buildOrbitalSegments(ring, centerX, centerY, radius, fov)
    );

    // 1. Back orbital ring arcs
    for (let i = 0; i < ringDatas.length; i += 1) {
      drawOrbitalLayer(ringDatas[i], false);
    }

    // 2. Back translucent crystal faces
    drawCrystalPass(projectedVerts, sortedFaces, false);

    // 3. Pulsing inner plasma core & octahedral cage
    drawInnerPlasmaCore(centerX, centerY, radius, fov, pulse, colorKey);

    // 4. Front volumetric shaded crystal faces
    drawCrystalPass(projectedVerts, sortedFaces, true);

    // 5. Glowing Fresnel & silhouette edges
    drawFresnelEdges(projectedVerts, faceInfos);

    // 6. Front orbital ring arcs & energy beads
    for (let i = 0; i < ringDatas.length; i += 1) {
      drawOrbitalLayer(ringDatas[i], true);
    }

    ctx.restore();
  }

  let rafId = 0;
  let lastTime = performance.now();
  let isIntersecting = true;
  let isModalOpen = false;
  let isRunning = false;

  function step(dt) {
    elapsed += dt;
    const colorLerp = Math.min(1, dt * 5);
    lerpRgb(primaryRgb, targetPrimaryRgb, colorLerp);
    lerpRgb(secondaryRgb, targetSecondaryRgb, colorLerp);

    pointer.smoothX = lerp(pointer.smoothX, pointer.x, Math.min(1, dt * 8));
    pointer.smoothY = lerp(pointer.smoothY, pointer.y, Math.min(1, dt * 8));

    if (!prefersReducedMotion && !pointer.dragging) {
      spinY += dt * 0.42 + pointer.dragVelX;
      spinX += dt * 0.14 + pointer.dragVelY;
      pointer.dragVelX *= Math.pow(0.08, dt);
      pointer.dragVelY *= Math.pow(0.08, dt);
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
      render();
      return;
    }

    if (!isRunning) {
      isRunning = true;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(loop);
    }
  }

  const pointerTarget = canvasEl.closest('#hero') || canvasEl;

  function refreshPointerTargetRect() {
    pointerTargetRect = pointerTarget.getBoundingClientRect();
  }

  function updatePointerFromEvent(event) {
    const rect = pointerTargetRect || pointerTarget.getBoundingClientRect();
    pointerTargetRect = rect;
    if (!rect.width || !rect.height) return;
    const nx = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
    const ny = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));
    pointer.x = nx;
    pointer.y = ny;

    if (coordsEl) {
      coordsEl.textContent = formatCoords(nx, ny);
    }

    if (pointer.dragging) {
      const dx = event.clientX - pointer.lastClientX;
      const dy = event.clientY - pointer.lastClientY;
      pointer.lastClientX = event.clientX;
      pointer.lastClientY = event.clientY;
      spinY += dx * 0.01;
      spinX += dy * 0.01;
      pointer.dragVelX = dx * 0.002;
      pointer.dragVelY = dy * 0.002;
    }

    if (prefersReducedMotion) {
      pointer.smoothX = pointer.x;
      pointer.smoothY = pointer.y;
      render();
    }
  }

  function handlePointerDown(event) {
    pointer.dragging = true;
    pointer.lastClientX = event.clientX;
    pointer.lastClientY = event.clientY;
    if (canvasEl.setPointerCapture) {
      try {
        canvasEl.setPointerCapture(event.pointerId);
      } catch {
        // Ignore capture failures on synthetic events
      }
    }
  }

  function handlePointerUp() {
    pointer.dragging = false;
  }

  function handlePointerLeave() {
    pointer.inside = false;
    pointer.dragging = false;
    pointer.x = 0;
    pointer.y = 0;
    if (coordsEl) {
      coordsEl.textContent = formatCoords(0, 0);
    }
    if (prefersReducedMotion) {
      pointer.smoothX = 0;
      pointer.smoothY = 0;
      render();
    }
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

  function handleModalState(event) {
    isModalOpen = Boolean(event?.detail?.open);
    syncLoopState();
  }

  pointerTarget.addEventListener('pointerenter', refreshPointerTargetRect, { passive: true });
  pointerTarget.addEventListener('pointermove', updatePointerFromEvent, { passive: true });
  pointerTarget.addEventListener('pointerleave', handlePointerLeave, { passive: true });
  canvasEl.addEventListener('pointerdown', handlePointerDown, { passive: true });
  window.addEventListener('pointerup', handlePointerUp, { passive: true });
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
      pointerTarget.removeEventListener('pointerenter', refreshPointerTargetRect);
      pointerTarget.removeEventListener('pointermove', updatePointerFromEvent);
      pointerTarget.removeEventListener('pointerleave', handlePointerLeave);
      canvasEl.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('brand:portalchange', handlePortalChange);
      window.removeEventListener('brand:modalstate', handleModalState);
      document.removeEventListener('visibilitychange', syncLoopState);
      motionQuery.removeEventListener('change', handleMotionChange);
    }
  };
}
