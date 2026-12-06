# Henrik Anderson Oloroso García — Personal Brand & Orbital HUD Portfolio

> Portafolio profesional y marca personal de **Henrik Anderson Oloroso García (`Anderson-Oloroso`)**, construido con HTML5 semántico, CSS3 moderno (paleta **High-Contrast Neon Obsidian** en modo **Dark-Only**: `#03040A`, `#070A16`, `#FFFFFF`, `#00F5FF`, `#FF007F`, `#00FF94`, `#B026FF` y `#FFE600`, con gradientes especulares optimizados en GPU y `clip-path` biselado) y Vanilla JavaScript ES Modules con motor `<canvas>` unificado a 60 FPS.

---

## Objetivo

Presentar el perfil ejecutivo y técnico en **Backend (Node.js/Express), Bases de Datos (PostgreSQL/MySQL/Qdrant), DevOps (Docker) y Ciberseguridad / IA aplicada (n8n + RAG)** mediante una experiencia visual madura alineada cromáticamente con el perfil de GitHub, con animaciones físicas y volumétricas en tiempo real y cero dependencias externas de runtime.

---

## Tecnologías & Motores Visuales

- **HTML5 Semántico:** jerarquía única de `<h1>`, metadatos OpenGraph completos y 6 Portales HUD (`Hero`, `Perfil`, `Experiencia`, `Ecosistema`, `Proyectos`, `Vida & Contacto`).
- **CSS3 Moderno (GitHub Markdown Dark `#0D1117`):** Custom Properties dinámicas mutando entre 6 paletas suaves Cian/Esmeralda, orbes ambientales por gradiente radial sin filtros costosos de CPU/GPU, pausa automática de animaciones CSS fuera de viewport (`.is-in-view`), barra `scaleX()` en compositor GPU, Tríptico Holográfico con perspectiva 3D y anillo radial *Orblyss*.
- **Motores `<canvas>` 60 FPS (`js/engine/`):**
  - `canvas-world.js`: Canvas unificado de fondo con DPR adaptativo, cuadrícula en perspectiva infinita, polvo con sprites cacheados y cubo con físicas parabólicas + salto predictivo.
  - `dataflow-wave.js`: Capa de flujo de telemetría multi-armónico (`createDataFlowLayer`) con buffers tipados `Float32Array` y pulsos de datos integrados en `#cyber-canvas`.
  - `holo-core.js`: Cristal 3D volumétrico sombreado con algoritmo del pintor, rotaciones precomputadas, núcleo de plasma y doble anillo giroscópico orbital.
  - `iso-scanner.js`: Pila isométrica 3D de 3 capas arquitectónicas con plano láser volumétrico reactivo al rol seleccionado.
  - `audio-synth.js`: Sintetizador opt-in (`SFX: OFF` por defecto) con Web Audio API.
- **Módulos UI Interactivo (`js/ui/`):**
  - `portal-observer.js`: Barra de sincronización continua (`0%–100%` vía `scaleX`), `IntersectionObserver` por portales, activación de `.is-in-view` y *scroll reveal*.
  - `jump-orbs.js`: Medidores SVG circulares, filtros por dominio y *Jump Orbs* concéntricos con ondas expansivas bajo demanda.
  - `projects-showcase.js`: **Tríptico Holográfico Interactivo**, Matriz de **14 Sectores (repositorios reales de GitHub)** y modal técnico de arquitectura.
  - `orblyss-life.js`: Anillo radial cromático de 8 intereses personales con galería modal fotográfica.
- **Internacionalización:** Soporte bilingüe completo (`ES` / `EN`) persistente en `localStorage`.

---

## Estructura del Proyecto

```text
my-personal-brand/
├── index.html                  # Documento principal semántico y 6 Portales HUD
├── README.md
├── .gitignore
├── assets/
│   ├── cv/
│   │   └── CV_Personalizado_Henrik_Anderson_Oloroso.pdf
│   └── img/
│       ├── Hnk.jpeg
│       ├── favicon.ico
│       ├── ia.svg
│       ├── hobbies/            # 8 fotografías reales
│       └── projects/
│           ├── banners/        # 14 banners SVG limpios con el nombre de cada proyecto
│           ├── minerva-diagram.png
│           └── karenflix-diagram.png
├── scripts/
│   └── generate-project-banners.mjs
├── css/
│   ├── tokens.css              # Tokens GitHub Dark (#0D1117 / #0891B2 / #34A867) y 6 portales
│   ├── base.css                # Reset, orbes ambientales, scroll reveal y canvas base
│   ├── layout.css              # Header HUD, Tríptico 3D, Orblyss Ring y layout responsivo
│   └── components.css          # Tarjetas especulares, Jump Orbs, modales y barras HUD
└── js/
    ├── main.js                 # Orquestador ESM principal
    ├── data/
    │   ├── portfolio-data.js   # Perfil, 2 experiencias, 18 skills, 14 repos GitHub y 8 hobbies
    │   └── i18n.js             # Traducción ES / EN
    ├── engine/
    │   ├── canvas-world.js     # Canvas unificado con DPR adaptativo + cubo con físicas 60 FPS
    │   ├── holo-core.js        # Cristal volumétrico 3D + anillos orbitales
    │   ├── dataflow-wave.js    # Capa de onda armónica integrada en #cyber-canvas
    │   ├── iso-scanner.js      # Stack isométrico 3D con láser volumétrico
    │   └── audio-synth.js      # Web Audio API opt-in (hover, click, orb, portal, switch)
    └── ui/
        ├── portal-observer.js  # Progreso scaleX, mutación de portales, .is-in-view y reflejo
        ├── jump-orbs.js        # Medidores SVG y Jump Orbs interactivos
        ├── projects-showcase.js# Tríptico Holográfico, Matriz 14 Sectores y Modal Técnico
        └── orblyss-life.js     # Anillo radial cromático de 8 intereses + fotos reales
```

---

## Cómo Ejecutarlo Localmente

Este proyecto utiliza ES Modules nativos (`<script type="module">`), por lo que requiere servirse mediante HTTP local:

```bash
# Opción 1: Python
python -m http.server 8095

# Opción 2: Node.js
npx serve . -p 8095
```

Abrir luego `http://localhost:8095` en el navegador.

---

## Flujo de Versionamiento (Gitflow)

- `main` — Base estable de producción.
- `develop` — Rama de integración continua por fases.
- `feat/fase-1-base-tokens` — Arquitectura base HTML5, CSS y catálogo inicial.
- `feat/fase-2-canvas-world` — Motor `<canvas>` 2D de perspectiva y cubo con físicas.
- `fix/svg-banner-labels` y `fix/responsive-header-and-icons` — Ajustes de banners SVG y responsividad del header.
- `feat/mature-orbital-redesign` — Rediseño negro abisal `#020307`, motores volumétricos 3D (`holo-core`, `dataflow-wave`, `iso-scanner`), `Jump Orbs`, `Tríptico Holográfico` (14 repositorios), anillo `Orblyss` y audio Web Audio API opt-in.
- `fix/fps-optimization-and-cleanup` — Consolidación a canvas único, eliminación de blurs costosos de GPU, pausa por viewport/modal, eliminación de `Disponible` y retiro de gráfica GitHub hacia el perfil `Anderson-Oloroso`.
- `release/v1.0.0` y `release/v1.1.0` — Cortes de lanzamiento versionados.
- `feat/github-readme-palette-and-banners` y `release/v1.2.0` — Unificación visual con la paleta suavizada del perfil de GitHub (`#0D1117`, `#0F172A`, `#0891B2`, `#34A867`, `#56D364`, `#79C0FF`) y generación de 14 banners SVG con nombre sin badges duplicados.
- `feat/hobby-images-and-stack-modal` y `release/v1.3.0` — Renovación de las 8 fotografías editoriales oscuras del núcleo Orblyss (`assets/img/hobbies/*.jpg`) y apertura inmediata de modal técnico (`#stack-modal`) al pulsar cualquier *Jump Orb* en lugar de mostrar la descripción al pie.
- `feat/warm-lively-palette` y `release/v1.4.0` — Evolución a paleta cálida y animada **Warm Sunset Obsidian** (`#14100E`, `#1D1613`, ámbar `#F59E0B`, coral `#FB7185`, mandarina `#F97316`, oro `#FBBF24` y turquesa cálido `#14B8A6`) aplicada de forma consistente en tokens CSS, motores `<canvas>`, datos de portafolio y los 14 banners SVG.
- `feat/neon-high-contrast-palette` y `release/v1.5.0` — Migración atómica a paleta **High-Contrast Neon Obsidian** (`#03040A`, `#070A16`, blanco puro `#FFFFFF`, cian neón `#00F5FF`, magenta `#FF007F`, menta ácida `#00FF94`, violeta `#B026FF` y dorado neón `#FFE600`) con commits atómicos por capa y Gitflow completo.

---

## Autoría

**Henrik Anderson Oloroso García** (`Anderson-Oloroso`)  
Técnico en Desarrollo de Software · Ciudad de Guatemala, Guatemala  
- GitHub: [github.com/Anderson-Oloroso](https://github.com/Anderson-Oloroso)  
- LinkedIn: [linkedin.com/in/Anderson-oloroso](https://linkedin.com/in/Anderson-oloroso)  
- Correo: `o.and871@gmail.com`
