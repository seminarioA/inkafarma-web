# Inkafarma — Evaluación Final de Desarrollo Web (IDAT)

**Sitio publicado:** <https://seminarioa.github.io/inkafarma-web/>

- **Curso:** Desarrollo Web — IDAT
- **Evaluación:** Final
- **Alumno:** Alejandro Valentino Seminario Medina
- **Tecnologías:** HTML5, CSS3 propio (80 líneas) y Bootstrap 5.3.3 local. Sin JavaScript, sin backend y sin gradientes.

> Proyecto académico. **No es el sitio oficial de Inkafarma** ni se realizan ventas reales.

## 1. Páginas (3 HTML)

| Archivo | Contenido |
|---|---|
| `index.html` | Inicio: portada, beneficios, catálogo destacado (`#catalogo`), sedes (`#locales`) y preguntas frecuentes (`#informacion`). |
| `perfil.html` | Mi cuenta › Mi perfil: formulario de datos personales, preferencias, seguridad y avisos, tipo de cliente, foto y zona de riesgo (basado en el wireframe «Mi perfil»). |
| `carrito.html` | Carrito: tabla de productos, resumen del pedido, barra de envío gratis y confirmación con `:target` (`#pedido-confirmado`). |

La navegación es sencilla y compartida: Inicio, Catálogo, Locales, Información, Mi cuenta y Carrito (con contador). Cada página tiene su enlace `aria-current="page"`, migas de pan, enlace «Saltar al contenido», textos alternativos y foco visible. Las confirmaciones sin JavaScript usan `:target` (también la baja de cuenta en `perfil.html#confirmar-baja`).

## 2. Cómo visualizar

Abre `index.html` en cualquier navegador o usa un servidor local:

```bash
cd inkafarma-web
python3 -m http.server 8000
# http://localhost:8000
```

## 3. Estructura

```
inkafarma-web/
├── index.html
├── perfil.html
├── carrito.html
├── sitemap.xml
├── robots.txt
└── assets/
    ├── css/styles.css                  Hoja propia (80 líneas, sin gradientes)
    ├── fonts/sora-latin-variable.woff2 Fuente personalizada para títulos
    ├── fonts/inter-latin-variable.woff2 Fuente personalizada para texto
    ├── img/favicon.svg
    ├── img/icons/*.svg                Iconos Font Awesome Free 6.7.2 (CC BY 4.0, https://fontawesome.com)
    └── vendor/bootstrap/bootstrap.min.css (5.3.3 local)
```

Los iconos de productos, marca, buscador, carrito y beneficios son SVGs oficiales de **Font Awesome Free** descargados en `assets/img/icons/` y enlazados con `<img>`; no se dibujan iconos a mano ni se usa JavaScript.

## 4. Cumplimiento de la rúbrica

### Criterio 1 — HTML, navegación, accesibilidad y usabilidad (12 pts)
- HTML5 semántico: `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `fieldset`/`legend`, `table` con `caption` y `th scope`.
- Navegación: menú principal, migas de pan, anclas internas (`#catalogo`, `#locales`, `#informacion`, `#pedido-confirmado`, `#confirmar-baja`) y enlaces entre las 3 páginas.
- Accesibilidad: `lang="es"`, enlace de salto, `aria-label`, `aria-labelledby`, `aria-current`, `aria-describedby`, `role="search"`, `role="status"`, `abbr title`, `visually-hidden`, etiquetas asociadas a todos los campos y `:focus-visible`.
- Usabilidad: diseño adaptable (móvil, tableta y escritorio), botones grandes, mensajes de ayuda y avisos de demostración.

### Criterio 2 — CSS propio + Bootstrap, animaciones, transiciones y fuentes (8 pts)
- **Bootstrap 5.3.3** local para grid (`container-xl`, `row`, `col-*`), botones, badges, alertas, formularios, tabla, tarjetas, utilidades de espaciado y flex.
- **CSS propio (80 líneas)** con variables `:root`, fuentes `@font-face` autoalojadas (**Sora** e **Inter**), selectores por etiqueta, clase, ID, pseudo-clases (`:hover`, `:focus`, `:focus-within`, `:target`, `[aria-current]`, `[open]`) y pseudo-elementos (`::after`, `::selection`, `::-webkit-details-marker`).
- **Animaciones CSS (5 `@keyframes`)**: `aparecer` (textos, respuestas y confirmación), `flotar` (ilustración), `latido` (logo y contador del carrito), `onda` (punto del titular) y `destello` (barra de envío gratis).
- **Transiciones suaves** de color y posición en botones, tarjetas, productos, enlaces del menú, preguntas frecuentes, campos y pie de página.
- **Colores planos** en CSS y SVG: sin `linear-gradient` ni `radial-gradient`.
- Respeta `prefers-reduced-motion` y estilos de impresión.

## 5. Temas aplicados

Selectores, unidades y modelo de caja; Bootstrap (grid, tablas, botones, listas, imágenes/SVG, alertas, formularios); transiciones y animaciones; pseudo-clases y pseudo-elementos; fuentes personalizadas; navegación con menú, enlaces y anclas; diseño adaptable.

---

© 2026 Alejandro Valentino Seminario Medina. Elaborado con HTML, CSS y Bootstrap 5.3 (sin JavaScript).
