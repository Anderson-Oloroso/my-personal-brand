# Henrik Anderson Oloroso García — Personal Brand & Cyber-Rhythm Portfolio

> Portafolio profesional y marca personal de **Henrik Anderson Oloroso García (`Anderson-Oloroso`)**, construido con HTML5 semántico, CSS3 moderno (tokens dinámicos por portales, Glassmorphism HUD, `clip-path` biselado) y Vanilla JavaScript ES Modules con motor `<canvas>` 2D a 60 FPS en modo **Dark-Only**.

---

## Objetivo

Fusionar la claridad ejecutiva de un perfil técnico orientado a **Backend (Node.js/Express), Bases de Datos (PostgreSQL/MySQL/Qdrant), DevOps (Docker) y Ciberseguridad / IA aplicada (n8n + RAG)** con una interfaz inmersiva inspirada en estéticas HUD futuristas y físicas arcade rítmicas, manteniendo cero dependencias externas de runtime y contraste de lectura óptimo.

---

## Tecnologías

- **HTML5 Semántico:** jerarquía única de `<h1>`, metadatos OpenGraph completos y secciones estructuradas por portales.
- **CSS3 Moderno (Dark-Only):** Custom Properties (`#06080F` fondo espacial, `#0D1220` HUD con `backdrop-filter: blur(12px)`), CSS Grid / Bento Grid, cortes biselados `clip-path` y paleta dinámica por sección.
- **Vanilla JavaScript (ESM):** arquitectura modular (`data/`, `engine/`, `ui/`), internacionalización bilingüe (`ES` / `EN`) persistente en `localStorage` y motor gráfico `<canvas>` 2D optimizado a 60 FPS.
- **Tipografía:** `Orbitron`, `Space Grotesk` y `Fira Code`.

---

## Estructura del Proyecto

```text
my-personal-brand/
├── index.html                  # Documento principal semántico y portales HUD
├── README.md
├── .gitignore
├── assets/
│   ├── cv/
│   │   └── CV_Personalizado_Henrik_Anderson_Oloroso.pdf
│   └── img/
│       ├── Hnk.jpeg
│       ├── favicon.ico
│       ├── ia.svg
│       ├── tutorbot.jpg
│       ├── hobbies/            # 8 fotografías reales
│       └── projects/           # Banners SVG y diagramas locales
├── css/
│   ├── tokens.css              # Variables Dark-Only y paletas de portales
│   ├── base.css                # Reset, tipografía y canvas de fondo
│   ├── layout.css              # Header HUD, barra de sincronización y Bento Grid
│   └── components.css          # Tarjetas biseladas, botones y barras HUD
└── js/
    ├── main.js                 # Orquestador ESM principal
    ├── data/
    │   ├── portfolio-data.js   # Perfil, experiencia, stack, 12 proyectos GitHub y hobbies
    │   └── i18n.js             # Traducción ES / EN
    ├── engine/
    │   └── canvas-world.js     # Grid en perspectiva + partículas + cubo con físicas 60 FPS
    └── ui/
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
- `feat/fase-1-base-tokens` — Arquitectura HTML5, CSS Dark-Only, i18n y catálogo de 12 repositorios.
- `feat/fase-2-canvas-world` — Motor `<canvas>` 2D a 60 FPS con grid en perspectiva y cubo con físicas reales.

---

## Autoría

**Henrik Anderson Oloroso García** (`Anderson-Oloroso`)  
Técnico en Desarrollo de Software · Ciudad de Guatemala, Guatemala  
- GitHub: [github.com/Anderson-Oloroso](https://github.com/Anderson-Oloroso)  
- LinkedIn: [linkedin.com/in/Anderson-oloroso](https://linkedin.com/in/Anderson-oloroso)  
- Correo: `o.and871@gmail.com`
