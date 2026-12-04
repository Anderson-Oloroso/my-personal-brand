#!/usr/bin/env node
/**
 * Generates 14 bespoke 16:9 SVG project banners unified with the Warm Sunset Obsidian palette:
 * #14100E / #1D1613 / #261D19 surfaces, #3D312B hairlines, and lively Amber, Coral, Tangerine,
 * Gold, Rose & Tropical Teal accents.
 */

import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const OUT_DIR = resolve(process.cwd(), 'assets/img/projects/banners');

const BANNERS = [
  {
    id: 'orion-link-backend',
    code: 'SEC-01 · FTTH ISP',
    name: 'Orion Link',
    subtitle: 'CRM Técnico & Telemetría Óptica FTTH',
    tags: ['Node.js', 'Express 5', 'MySQL 8', 'Docker'],
    accent: '#F59E0B',
    secondary: '#FB7185',
    motif: 'ftth'
  },
  {
    id: 'qtrail',
    code: 'SEC-02 · RAG VECTORIAL',
    name: 'QTrail',
    subtitle: 'Notas con Búsqueda Semántica Híbrida',
    tags: ['Express 5', 'Qdrant', 'Gemini API'],
    accent: '#F97316',
    secondary: '#FBBF24',
    motif: 'vector'
  },
  {
    id: 'minerva-backend',
    code: 'SEC-03 · ENTERPRISE API',
    name: 'Minerva Lib',
    subtitle: 'API Empresarial de Biblioteca & Ventas',
    tags: ['Node.js', 'MySQL2', 'JWT', 'Docker'],
    accent: '#FB7185',
    secondary: '#F59E0B',
    motif: 'library'
  },
  {
    id: 'karenflix-backend',
    code: 'SEC-04 · MEDIA CATALOG',
    name: 'KarenFlix',
    subtitle: 'Catálogo Multimedia, Reseñas & OpenAPI',
    tags: ['Express', 'MySQL 8', 'Passport JWT', 'Swagger'],
    accent: '#F43F5E',
    secondary: '#FB923C',
    motif: 'media'
  },
  {
    id: 'tessa',
    code: 'SEC-05 · AI ASSISTANT',
    name: 'Tessa',
    subtitle: 'Asistente Virtual RAG & Memoria Híbrida',
    tags: ['n8n', 'Qdrant', 'Gemini', 'MongoDB'],
    accent: '#14B8A6',
    secondary: '#FBBF24',
    motif: 'pipeline'
  },
  {
    id: 'lueurfle-n8n-rag',
    code: 'SEC-06 · INFRA RAG',
    name: 'Lueurfle RAG',
    subtitle: 'Pipeline Vectorial Desacoplado en n8n',
    tags: ['n8n', 'Qdrant', 'Docker Compose', 'RAG'],
    accent: '#34D399',
    secondary: '#F59E0B',
    motif: 'nodes'
  },
  {
    id: 'master-pass',
    code: 'SEC-07 · CYBERSECURITY',
    name: 'MasterPass',
    subtitle: 'Bóveda Criptográfica AES-128 & SHA-256',
    tags: ['Python', 'AES-128', 'Fernet', 'SHA-256'],
    accent: '#FBBF24',
    secondary: '#FB7185',
    motif: 'shield'
  },
  {
    id: 'node-express-core',
    code: 'SEC-08 · ARCHITECTURE',
    name: 'Node Express Core',
    subtitle: 'Patrones Backend ESM & Seguridad Web',
    tags: ['Node.js', 'Express', 'MySQL2', 'Bruno'],
    accent: '#F59E0B',
    secondary: '#14B8A6',
    motif: 'layers'
  },
  {
    id: 'nexo-bot',
    code: 'SEC-09 · AI CLIENT ESM',
    name: 'Nexo-Bot',
    subtitle: 'Cliente Modular para Google Gemini BYOK',
    tags: ['JavaScript ESM', 'Gemini API', 'Markdown'],
    accent: '#FB923C',
    secondary: '#34D399',
    motif: 'bot'
  },
  {
    id: 'tech-zone',
    code: 'SEC-10 · DATA FIRST SQL',
    name: 'TechZone',
    subtitle: 'Modelo Relacional & Rutinas PL/pgSQL',
    tags: ['PostgreSQL', 'PL/pgSQL', 'ER Model', 'DQL'],
    accent: '#F97316',
    secondary: '#FB7185',
    motif: 'database'
  },
  {
    id: 'countries-express-rate-limit',
    code: 'SEC-11 · TRAFFIC GUARD',
    name: 'Countries API',
    subtitle: 'Control de Tráfico & Validación REST',
    tags: ['Express', 'Rate Limit', 'Docker', 'REST'],
    accent: '#14B8A6',
    secondary: '#FB923C',
    motif: 'radar'
  },
  {
    id: 'proyecto-tutorbot',
    code: 'SEC-12 · AUTOMATION',
    name: 'TutorBot',
    subtitle: 'Orquestación de Tutorías en Telegram',
    tags: ['n8n', 'Telegram API', 'Webhooks'],
    accent: '#FB7185',
    secondary: '#FBBF24',
    motif: 'webhooks'
  },
  {
    id: 'hydra-gym',
    code: 'SEC-13 · MODULAR SYSTEM',
    name: 'HYDRA GYM',
    subtitle: 'Sistema Modular de Gestión Deportiva',
    tags: ['Node.js', 'JavaScript', 'MySQL'],
    accent: '#34D399',
    secondary: '#F97316',
    motif: 'metrics'
  },
  {
    id: 'inventario-tienda',
    code: 'SEC-14 · PYTHON APP',
    name: 'Inventario Tienda',
    subtitle: 'Gestión CRUD de Stock & Valuación',
    tags: ['Python', 'CRUD', 'Data Structures'],
    accent: '#FBBF24',
    secondary: '#F43F5E',
    motif: 'cubes'
  }
];

function escapeXml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function renderMotif(motif, accent, secondary) {
  const cx = 638;
  const cy = 228;
  switch (motif) {
    case 'ftth':
      return `
        <g transform="translate(${cx}, ${cy})">
          <circle cx="0" cy="0" r="88" fill="none" stroke="${accent}" stroke-opacity="0.24" stroke-width="1.2" stroke-dasharray="6 5"/>
          <circle cx="0" cy="0" r="54" fill="none" stroke="${secondary}" stroke-opacity="0.30" stroke-width="1.4"/>
          <path d="M-74,-34 C-34,-34 -26,0 0,0 C26,0 38,-46 72,-46 M-74,34 C-34,34 -26,0 0,0 C26,0 38,46 72,46 M0,0 L80,0" fill="none" stroke="${accent}" stroke-width="2" stroke-opacity="0.74"/>
          <rect x="-24" y="-24" width="48" height="48" rx="10" fill="#261D19" stroke="${accent}" stroke-width="1.8"/>
          <circle cx="0" cy="0" r="8" fill="${secondary}" fill-opacity="0.88"/>
          <circle cx="-74" cy="-34" r="5" fill="#261D19" stroke="${accent}" stroke-width="1.8"/>
          <circle cx="-74" cy="34" r="5" fill="#261D19" stroke="${accent}" stroke-width="1.8"/>
          <circle cx="72" cy="-46" r="5" fill="#261D19" stroke="${secondary}" stroke-width="1.8"/>
          <circle cx="80" cy="0" r="5" fill="#261D19" stroke="${secondary}" stroke-width="1.8"/>
          <circle cx="72" cy="46" r="5" fill="#261D19" stroke="${secondary}" stroke-width="1.8"/>
        </g>`;
    case 'vector':
      return `
        <g transform="translate(${cx}, ${cy})">
          <polygon points="0,-84 72,-42 72,42 0,84 -72,42 -72,-42" fill="#261D19" fill-opacity="0.65" stroke="${accent}" stroke-opacity="0.48" stroke-width="1.6"/>
          <polygon points="0,-50 43,-25 43,25 0,50 -43,25 -43,-25" fill="none" stroke="${secondary}" stroke-opacity="0.68" stroke-width="1.6"/>
          <path d="M0,-84 L0,84 M-72,-42 L72,42 M72,-42 L-72,42" stroke="${accent}" stroke-opacity="0.24" stroke-width="1.2"/>
          <circle cx="0" cy="0" r="10" fill="${secondary}"/>
          <circle cx="43" cy="-25" r="4.5" fill="${accent}"/>
          <circle cx="-43" cy="25" r="4.5" fill="${accent}"/>
        </g>`;
    case 'library':
      return `
        <g transform="translate(${cx - 72}, ${cy - 72})">
          <rect x="0" y="0" width="144" height="144" rx="14" fill="#261D19" fill-opacity="0.72" stroke="#3D312B" stroke-width="1.5"/>
          <rect x="20" y="24" width="22" height="96" rx="4" fill="none" stroke="${accent}" stroke-width="1.8"/>
          <rect x="52" y="34" width="24" height="86" rx="4" fill="${accent}" fill-opacity="0.16" stroke="${accent}" stroke-width="1.8"/>
          <rect x="86" y="20" width="22" height="100" rx="4" fill="none" stroke="${secondary}" stroke-width="1.8"/>
          <path d="M16 124h112" stroke="${secondary}" stroke-opacity="0.58" stroke-width="2" stroke-linecap="round"/>
        </g>`;
    case 'media':
      return `
        <g transform="translate(${cx}, ${cy})">
          <rect x="-86" y="-56" width="172" height="112" rx="12" fill="#261D19" fill-opacity="0.78" stroke="${accent}" stroke-opacity="0.58" stroke-width="1.8"/>
          <rect x="-72" y="-42" width="144" height="84" rx="8" fill="#14100E" stroke="#3D312B" stroke-width="1"/>
          <circle cx="0" cy="0" r="28" fill="${secondary}" fill-opacity="0.16" stroke="${secondary}" stroke-width="1.8"/>
          <polygon points="-8,-13 16,0 -8,13" fill="${accent}"/>
        </g>`;
    case 'pipeline':
      return `
        <g transform="translate(${cx}, ${cy})">
          <path d="M-82,0 C-40,0 -40,-48 0,-48 C40,-48 40,0 82,0 M-82,0 C-40,0 -40,48 0,48 C40,48 40,0 82,0" fill="none" stroke="${accent}" stroke-opacity="0.58" stroke-width="1.8"/>
          <rect x="-96" y="-18" width="36" height="36" rx="8" fill="#261D19" stroke="${accent}" stroke-width="1.8"/>
          <rect x="-20" y="-66" width="40" height="36" rx="8" fill="#261D19" stroke="${secondary}" stroke-width="1.8"/>
          <rect x="-20" y="30" width="40" height="36" rx="8" fill="#261D19" stroke="${accent}" stroke-width="1.8"/>
          <rect x="60" y="-18" width="36" height="36" rx="8" fill="#261D19" stroke="${secondary}" stroke-width="1.8"/>
          <circle cx="0" cy="0" r="9" fill="${secondary}"/>
        </g>`;
    case 'nodes':
      return `
        <g transform="translate(${cx}, ${cy})">
          <circle cx="0" cy="0" r="78" fill="none" stroke="#3D312B" stroke-width="1.4" stroke-dasharray="5 5"/>
          <line x1="-56" y1="-34" x2="56" y2="34" stroke="${accent}" stroke-opacity="0.52" stroke-width="1.8"/>
          <line x1="56" y1="-34" x2="-56" y2="34" stroke="${secondary}" stroke-opacity="0.52" stroke-width="1.8"/>
          <circle cx="0" cy="0" r="20" fill="#261D19" stroke="${accent}" stroke-width="2"/>
          <circle cx="-56" cy="-34" r="12" fill="#261D19" stroke="${secondary}" stroke-width="1.8"/>
          <circle cx="56" cy="-34" r="12" fill="#261D19" stroke="${accent}" stroke-width="1.8"/>
          <circle cx="-56" cy="34" r="12" fill="#261D19" stroke="${accent}" stroke-width="1.8"/>
          <circle cx="56" cy="34" r="12" fill="#261D19" stroke="${secondary}" stroke-width="1.8"/>
        </g>`;
    case 'shield':
      return `
        <g transform="translate(${cx}, ${cy})">
          <path d="M0,-82 L68,-52 L68,6 C68,52 34,78 0,92 C-34,78 -68,52 -68,6 L-68,-52 Z" fill="#261D19" fill-opacity="0.82" stroke="${accent}" stroke-width="2"/>
          <path d="M0,-58 L46,-36 L46,4 C46,38 22,58 0,68 C-22,58 -46,38 -46,4 L-46,-36 Z" fill="none" stroke="${secondary}" stroke-opacity="0.58" stroke-width="1.4"/>
          <rect x="-18" y="-12" width="36" height="28" rx="5" fill="#14100E" stroke="${accent}" stroke-width="1.8"/>
          <path d="M-10,-12 V-22 A10,10 0 0 1 10,-22 V-12" fill="none" stroke="${secondary}" stroke-width="2"/>
          <circle cx="0" cy="2" r="3.5" fill="${secondary}"/>
        </g>`;
    case 'layers':
      return `
        <g transform="translate(${cx}, ${cy})">
          <polygon points="0,-74 82,-36 0,2 -82,-36" fill="#261D19" stroke="${accent}" stroke-width="1.8"/>
          <polygon points="0,-32 82,6 0,44 -82,6" fill="#261D19" fill-opacity="0.88" stroke="${secondary}" stroke-width="1.8"/>
          <polygon points="0,10 82,48 0,86 -82,48" fill="#261D19" fill-opacity="0.78" stroke="#3D312B" stroke-width="1.6"/>
        </g>`;
    case 'bot':
      return `
        <g transform="translate(${cx}, ${cy})">
          <rect x="-66" y="-52" width="132" height="104" rx="20" fill="#261D19" stroke="${accent}" stroke-width="2"/>
          <rect x="-44" y="-22" width="88" height="44" rx="10" fill="#14100E" stroke="#3D312B" stroke-width="1.4"/>
          <circle cx="-18" cy="0" r="8" fill="${secondary}"/>
          <circle cx="18" cy="0" r="8" fill="${accent}"/>
          <path d="M0,-52 V-74 M-26,64 H26" stroke="${secondary}" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="0" cy="-78" r="5" fill="${accent}"/>
        </g>`;
    case 'database':
      return `
        <g transform="translate(${cx}, ${cy})">
          <ellipse cx="0" cy="-54" rx="64" ry="20" fill="#261D19" stroke="${accent}" stroke-width="1.8"/>
          <path d="M-64,-54 V46 C-64,57 -35,66 0,66 C35,66 64,57 64,46 V-54" fill="#261D19" fill-opacity="0.75" stroke="${accent}" stroke-width="1.8"/>
          <path d="M-64,-20 C-64,-9 -35,0 0,0 C35,0 64,-9 64,-20 M-64,14 C-64,25 -35,34 0,34 C35,34 64,25 64,14" fill="none" stroke="${secondary}" stroke-opacity="0.72" stroke-width="1.6"/>
        </g>`;
    case 'radar':
      return `
        <g transform="translate(${cx}, ${cy})">
          <circle cx="0" cy="0" r="78" fill="#261D19" fill-opacity="0.65" stroke="#3D312B" stroke-width="1.5"/>
          <circle cx="0" cy="0" r="52" fill="none" stroke="${accent}" stroke-opacity="0.48" stroke-width="1.4"/>
          <circle cx="0" cy="0" r="26" fill="none" stroke="${secondary}" stroke-opacity="0.68" stroke-width="1.4"/>
          <path d="M0,-78 V78 M-78,0 H78" stroke="#3D312B" stroke-width="1.1"/>
          <path d="M0,0 L56,-54" stroke="${secondary}" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="42" cy="-24" r="5" fill="${accent}"/>
          <circle cx="-30" cy="36" r="4" fill="${secondary}"/>
        </g>`;
    case 'webhooks':
      return `
        <g transform="translate(${cx}, ${cy})">
          <path d="M-46,24 A34,34 0 1 1 -10,-36 L26,-26 A34,34 0 1 1 10,36 Z" fill="none" stroke="${accent}" stroke-opacity="0.58" stroke-width="2"/>
          <circle cx="-26" cy="-42" r="14" fill="#261D19" stroke="${accent}" stroke-width="2"/>
          <circle cx="44" cy="-6" r="14" fill="#261D19" stroke="${secondary}" stroke-width="2"/>
          <circle cx="-12" cy="48" r="14" fill="#261D19" stroke="${accent}" stroke-width="2"/>
          <circle cx="0" cy="0" r="6" fill="${secondary}"/>
        </g>`;
    case 'metrics':
      return `
        <g transform="translate(${cx}, ${cy})">
          <rect x="-78" y="-58" width="156" height="116" rx="12" fill="#261D19" stroke="#3D312B" stroke-width="1.5"/>
          <rect x="-52" y="4" width="20" height="36" rx="3" fill="${accent}" fill-opacity="0.74"/>
          <rect x="-22" y="-18" width="20" height="58" rx="3" fill="${secondary}" fill-opacity="0.80"/>
          <rect x="8" y="-36" width="20" height="76" rx="3" fill="${accent}" fill-opacity="0.90"/>
          <rect x="38" y="-8" width="20" height="48" rx="3" fill="${secondary}" fill-opacity="0.74"/>
        </g>`;
    case 'cubes':
    default:
      return `
        <g transform="translate(${cx}, ${cy})">
          <polygon points="0,-72 64,-36 0,0 -64,-36" fill="#261D19" stroke="${accent}" stroke-width="1.8"/>
          <polygon points="-64,-36 0,0 0,72 -64,36" fill="#1D1613" stroke="#3D312B" stroke-width="1.6"/>
          <polygon points="64,-36 0,0 0,72 64,36" fill="#261D19" stroke="${secondary}" stroke-width="1.8"/>
        </g>`;
  }
}

function buildBannerSvg(item) {
  const nameFontSize = item.name.length > 15 ? 40 : item.name.length > 12 ? 44 : 50;
  const tagChips = [];
  let cursorX = 56;
  for (const tag of item.tags) {
    const label = escapeXml(tag);
    const chipWidth = Math.max(76, tag.length * 9 + 28);
    if (cursorX + chipWidth > 520) break;
    tagChips.push(`
      <rect x="${cursorX}" y="352" width="${chipWidth}" height="32" rx="7" fill="#261D19" stroke="#3D312B" stroke-width="1.2"/>
      <text x="${cursorX + chipWidth / 2}" y="372" text-anchor="middle" fill="#C8B6A6" font-family="'JetBrains Mono', ui-monospace, Consolas, monospace" font-size="13" font-weight="600">${label}</text>
    `);
    cursorX += chipWidth + 10;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450" role="img" aria-label="${escapeXml(item.name)}">
  <defs>
    <linearGradient id="bg-${item.id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#14100E"/>
      <stop offset="55%" stop-color="#1D1613"/>
      <stop offset="100%" stop-color="#14100E"/>
    </linearGradient>
    <linearGradient id="wave-${item.id}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#1D1613" stop-opacity="0.28"/>
      <stop offset="50%" stop-color="${item.accent}" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="${item.secondary}" stop-opacity="0.28"/>
    </linearGradient>
    <linearGradient id="bar-${item.id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${item.accent}"/>
      <stop offset="100%" stop-color="${item.secondary}"/>
    </linearGradient>
    <pattern id="grid-${item.id}" width="36" height="36" patternUnits="userSpaceOnUse">
      <path d="M 36 0 L 0 0 0 36" fill="none" stroke="#2B221D" stroke-width="1"/>
    </pattern>
  </defs>

  <rect width="800" height="450" fill="url(#bg-${item.id})"/>
  <rect width="800" height="450" fill="url(#grid-${item.id})" opacity="0.72"/>

  <!-- Warm sunset wave header & floor tint -->
  <path d="M0,0 H800 V74 C640,104 510,36 330,68 C190,94 85,54 0,72 Z" fill="url(#wave-${item.id})"/>
  <path d="M0,450 H800 V392 C660,364 520,420 320,394 C170,374 75,408 0,388 Z" fill="url(#wave-${item.id})" opacity="0.65"/>

  <!-- Outer subtle warm obsidian border -->
  <rect x="18" y="18" width="764" height="414" rx="14" fill="none" stroke="#3D312B" stroke-width="1.2"/>

  <!-- Right-side architectural motif (top-right kept clear for SEC pill) -->
  ${renderMotif(item.motif, item.accent, item.secondary)}

  <!-- Left vertical palette bar matching banner -->
  <rect x="44" y="138" width="4" height="168" rx="2" fill="url(#bar-${item.id})"/>

  <!-- Domain code pill -->
  <rect x="56" y="48" width="${Math.max(165, item.code.length * 8.4 + 28)}" height="28" rx="6" fill="#261D19" stroke="#3D312B" stroke-width="1.1"/>
  <circle cx="72" cy="62" r="4" fill="${item.secondary}"/>
  <text x="84" y="66" fill="#FBBF24" font-family="'JetBrains Mono', ui-monospace, Consolas, monospace" font-size="12" font-weight="600">${escapeXml(item.code)}</text>

  <!-- Primary Project Name -->
  <text x="60" y="206" fill="#FAF3EC" font-family="'Space Grotesk', 'Segoe UI', -apple-system, sans-serif" font-size="${nameFontSize}" font-weight="700" letter-spacing="-0.6">${escapeXml(item.name)}</text>
  <text x="60" y="246" fill="#C8B6A6" font-family="'Segoe UI', -apple-system, sans-serif" font-size="18.5" font-weight="500">${escapeXml(item.subtitle)}</text>

  <!-- Subtle accent divider -->
  <line x1="60" y1="274" x2="290" y2="274" stroke="${item.accent}" stroke-opacity="0.48" stroke-width="1.5" stroke-linecap="round"/>

  <!-- Stack tags -->
  <g>
    ${tagChips.join('')}
  </g>
</svg>
`;
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  await Promise.all(
    BANNERS.map((item) => writeFile(resolve(OUT_DIR, `${item.id}.svg`), buildBannerSvg(item), 'utf8'))
  );
  console.log(`Generated ${BANNERS.length} warm SVG project banners in ${OUT_DIR}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
