# Neo Napoletana - Pizza Presentation Website

## Project Overview
A modern, presentation-only pizza website for "Neo Napoletana" (neo-napoletana.ro). Built with vanilla HTML/CSS/JS — no frameworks, no build step. Uses GSAP + ScrollTrigger for smooth scroll animations.

## Tech Stack
- **HTML5** — Semantic markup, single `index.html`
- **CSS3** — Custom properties, CSS Grid, `clamp()` fluid sizing, no preprocessors
- **Vanilla JS** — ES6+, no bundler
- **GSAP 3.12** — ScrollTrigger plugin via jsDelivr CDN
- **Fonts** — Google Fonts (Playfair Display, Space Mono)

## Conventions
- CSS files are split by purpose: reset, variables, base, layout, components, sections, animations, responsive
- All design tokens live in `css/variables.css` as custom properties
- All GSAP animation logic lives in `js/animations.js`
- Use `transform` and `opacity` only for animations (GPU-friendly)
- Images use `loading="lazy"` and `aspect-ratio: 4/3`
- Respect `prefers-reduced-motion: reduce` — disable all JS animations

## Testing
```bash
python3 -m http.server 8000
# Open http://localhost:8000
```

## Color Palette (Amalfi Coast)
- Cream: `#F8F6F0`
- Yellow (primary): `#F2B705`
- Azure (secondary accent): `#1577C2`
- Charcoal: `#121212`
