# Inkafarma — Sitio web adaptable (Evaluación Final · Desarrollo Web)

**Sitio publicado:** <https://seminarioa.github.io/inkafarma-web/>

- **Curso:** Desarrollo Web — IDAT
- **Evaluación:** Final
- **Modalidad:** Individual
- **Alumno:** Alejandro Valentino Seminario Medina
- **Tecnologías:** HTML5, CSS3 y Bootstrap 5.3 (solo hoja de estilos, sin JavaScript)

> Proyecto académico. **No es el sitio oficial de Inkafarma** ni se realizan ventas reales.

---

## 1. Descripción del producto

Tomando como insumo el wireframe de **«Mi perfil»** y el **mapa de sitio de 18 páginas** elaborados en la evaluación parcial, se desarrolló el sitio web completo de Inkafarma: una farmacia ficticia con catálogo, sedes, información legal y un área de cuenta para el usuario de ejemplo *Alejandro*.

El sitio es **100 % HTML + CSS**: no incluye archivos `.js` ni atributos de JavaScript. Los únicos recursos externos son Bootstrap CSS, dos fuentes tipográficas autoalojadas y un icono de favorito; todo lo demás (iconos, ilustraciones de productos, logotipo, mapas) está dibujado con SVG en línea.

### Páginas del sitio (24 HTML)

| Nivel | Sección | Páginas |
|---|---|---|
| 0 | Portada | `index.html` |
| 1 | Catálogo | `catalogo/index.html` + `jarabes.html`, `pastillas.html`, `inyecciones.html`, `cremas.html` |
| 1 | Locales / Sedes | `locales/index.html` + `lima.html`, `piura.html`, `arequipa.html` |
| 1 | Información | `informacion/index.html` + `terminos.html`, `legal.html`, `contacto.html` |
| 1 | Mi cuenta | `cuenta/index.html` + `perfil.html`, `compras.html`, `historial.html` (+ `historial-2.html` con paginación), `eliminar-cuenta.html` |
| Transversal | Compra | `carrito.html`, `confirmacion.html` |
| Transversal | Navegación | `mapa-del-sitio.html`, `sitemap.xml`, `robots.txt`, `404.html` |

Todas las páginas comparten la misma cabecera (logotipo, buscador, saludo y menú principal) y el mismo pie (enlaces legales y contacto). El menú marca la sección activa con `aria-current="page"` y cada página incluye migas de pan.

---

## 2. Cómo visualizar el proyecto

### Opción A — Abrir directamente
Descarga o clona el repositorio y abre `index.html` en cualquier navegador. Funciona sin conexión porque Bootstrap y las fuentes están dentro de `assets/`.

### Opción B — Servidor local (recomendado)
```bash
cd inkafarma-web
python3 -m http.server 8000
# Abre http://localhost:8000 en el navegador
```

### Opción C — Sitio publicado
Ingresa a <https://seminarioa.github.io/inkafarma-web/> (GitHub Pages, rama `main`, carpeta raíz).

---

## 3. Estructura de archivos

```
inkafarma-web/
├── index.html                  Portada
├── carrito.html                Carrito de demostración
├── confirmacion.html           Confirmación de pedido
├── mapa-del-sitio.html         Mapa del sitio para personas
├── 404.html                    Página de error
├── sitemap.xml / robots.txt    Archivos para buscadores
├── README.md
├── assets/
│   ├── css/
│   │   └── styles.css          Hoja de estilos propia (fuentes, variables, componentes y animaciones)
│   ├── fonts/
│   │   ├── sora-latin-variable.woff2    Títulos (Sora)
│   │   └── inter-latin-variable.woff2   Texto (Inter)
│   ├── img/
│   │   └── favicon.svg
│   └── vendor/
│       └── bootstrap/
│           └── bootstrap.min.css        Bootstrap 5.3.3 (MIT)
├── catalogo/    index.html · jarabes.html · pastillas.html · inyecciones.html · cremas.html
├── locales/     index.html · lima.html · piura.html · arequipa.html
├── informacion/ index.html · terminos.html · legal.html · contacto.html
└── cuenta/      index.html · perfil.html · compras.html · historial.html · historial-2.html · eliminar-cuenta.html
```

---

## 4. Relación con el temario del curso

| Tema del temario | Dónde se aplica |
|---|---|
| **Formas de insertar CSS** | Hoja de estilos externa `assets/css/styles.css` enlazada en todas las páginas. |
| **Selectores por etiqueta** | `body`, `h1`–`h6`, `a`, `table`, `hr`, `::selection`. |
| **Selectores por clase** | `.ink-card`, `.btn-brand`, `.ink-product`, `.hero`, `.order-steps`, etc. |
| **Selectores por ID** | `#contenido`, `#titulo-resumen` (usados de forma puntual, con comentario en el CSS). |
| **Pseudo-clases** | `:hover`, `:focus-visible`, `:focus-within`, `:focus`, `:checked`, `:first-child`, `:disabled`, `[aria-current="page"]`, `:target` (anclas del catálogo y del índice de términos). |
| **Pseudo-elementos** | `::before` y `::after` (subrayado animado del menú, círculos decorativos de tarjetas, subrayado del título, paso del pedido), `::placeholder`, `::marker`, `::selection` y `::-webkit-details-marker`. |
| **Maquetación con CSS** | Flexbox (`display: flex`), CSS Grid (`.order-steps`), `position: sticky` (menú de cuenta y tabla de contenido), variables CSS (`--ink-*`, `--cat-*`, `--art-*`), funciones `clamp()` y `aspect-ratio`. |
| **Transiciones y animaciones CSS** | 6 animaciones `@keyframes` y más de 15 transiciones suaves (ver sección 5). |
| **Grid de Bootstrap** | `container-xl`, `row`, `col-*`, `col-sm-*`, `col-md-*`, `col-lg-*`, `col-xl-*`, `offset-*`, `g-*`, `justify-content-*`, `align-items-*`. |
| **Elementos generales de Bootstrap** | Tablas (`.table`, `.table-responsive`), botones (`.btn`, `.btn-lg`, `.btn-outline-*`), listas (`.list-group`, `.list-unstyled`), imágenes/SVG fluidas, alertas (`.alert`, `.alert-info/warning/success/danger`), formularios (`.form-control`, `.form-select`, `.form-check`, `.form-switch`, `.input-group`, `.form-label`), tarjetas (`.card`, `.card-body`), badges, progress bar y breadcrumb. |
| **Navegación en Bootstrap** | Menú principal (`.navbar`, `.navbar-nav`, `.nav-item`, `.nav-link`), enlaces, migas de pan (`.breadcrumb`) y paginación real (`.pagination`) en el historial. |

---

## 5. Animaciones y transiciones CSS

El CSS define **7 `@keyframes`** agrupados en **6 efectos**:

| # | Animación (`@keyframes`) | Efecto | Dónde se ve |
|---|---|---|---|
| 1 | `ink-fade-up` | Aparición suave con desplazamiento vertical y opacidad | Títulos y textos del hero y de las cabeceras de página; respuestas del FAQ; retrasos escalonados `.delay-1` a `.delay-4`. |
| 2 | `ink-float` | Flotación vertical continua | Ilustración principal del inicio y tarjetas flotantes («Envío gratis», «3 compras activas», «100 % seguro»). |
| 3 | `ink-pulse` | Latido suave de escala | Logotipo de Inkafarma en cabecera y pie; icono de confirmación del pedido; avatar. |
| 4 | `ink-shimmer` | Destello diagonal que recorre la franja | Franja de llamada a la acción «¿Tienes dudas sobre un medicamento?» del inicio. |
| 5 | `ink-ping` / `ink-ping-ring` | Onda expansiva | Punto del mensaje del hero y paso activo («En camino», «Listo para recojo») en **Mis compras**. |
| 6 | `ink-stripes` | Franjas diagonales en movimiento | Barras de progreso de los pedidos activos en **Mis compras** y en el panel de cuenta. |

**Transiciones entre estados (color y posición):**

- Botones: cambio de color de fondo, elevación `translateY(-2px)`, sombra y efecto al pulsar.
- Menú principal: subrayado amarillo que crece con `transform: scaleX()` al pasar el cursor o en la página activa.
- Tarjetas de categoría, producto, beneficio, sede e información: elevación, sombra, rotación/zoom del icono y crecimiento del círculo decorativo.
- Enlaces del pie y del índice de términos: cambio de color y desplazamiento horizontal.
- Campos de formulario: borde y anillo de foco; interruptores e inputs con `accent-color`/color verde.
- Preguntas frecuentes (`<details>`): giro del icono chevron y aparición de la respuesta.
- Pasos del pedido: cambio de color y relleno de los círculos y líneas de conexión.

Todas las animaciones se desactivan automáticamente con `@media (prefers-reduced-motion: reduce)`.

---

## 6. Accesibilidad y usabilidad aplicadas

- **Idioma** declarado (`<html lang="es">`), título descriptivo y `meta description` en cada página.
- **Enlace de salto** «Saltar al contenido principal» visible al enfocar con teclado.
- **HTML semántico**: `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `figure`/`figcaption`, `address`, `time`, `abbr`, `mark`, `details`/`summary`, `fieldset`/`legend`, `datalist`.
- **Un solo `h1` por página** y jerarquía de encabezados coherente; el título de la página activa se marca con `aria-current="page"`.
- **Landmarks etiquetados**: `aria-label` en los `nav` (Principal, Migas de pan, Enlaces legales, Paginación…), en asides y en regiones.
- **Formularios accesibles**: cada campo tiene `label for`, los grupos usan `fieldset` + `legend`, los campos obligatorios se indican con `*` y `required`, los textos de ayuda se asocian con `aria-describedby`, se usan `autocomplete`, `inputmode`, `pattern`, `min`/`max`, `datalist` y validación nativa del navegador.
- **Foco visible** en todos los elementos interactivos (`:focus-visible` con contorno ámbar de 3 px) y foco visible también en el buscador (`.input-group:focus-within`).
- **Imágenes e iconos**: los iconos decorativos llevan `aria-hidden="true"` y los SVG informativos tienen `role="img"`, `<title>` o `aria-label`.
- **Contraste** de textos y botones revisado (texto oscuro sobre amarillo, blanco sobre verde oscuro, textos secundarios sobre fondos claros).
- **Áreas táctiles** de al menos 44–48 px en botones, enlaces del menú y controles de formulario.
- **Diseño adaptable** comprobado en 390 px (móvil), 768 px (tablet) y 1440 px (escritorio), sin desplazamiento horizontal de página; las tablas anchas se desplazan dentro de `.table-responsive`.
- **Estados no dependientes del color**: las etiquetas de estado del pedido incluyen texto («En camino», «Entregado», «Cancelado»), no solo color.
- **Movimiento reducido** respetado con `prefers-reduced-motion`.
- **Estilos de impresión** para ocultar cabecera, pie y botones.

---

## 7. Notas académicas y limitaciones

- **Sin JavaScript:** el carrito es una página de demostración con dos productos de ejemplo; los botones «Agregar al carrito» y «Finalizar compra» enlazan a `carrito.html` y `confirmacion.html` para mostrar el flujo completo de navegación.
- **Formularios de demostración:** al enviar el formulario de perfil o de contacto, la página se recarga (método `GET`); no existe backend ni base de datos, por lo que no se almacena información.
- **Paginación real** en el historial de compras: `cuenta/historial.html` (página 1) y `cuenta/historial-2.html` (página 2).
- **Datos de ejemplo:** productos, precios en soles, sedes, pedidos y datos de la cuenta son ficticios y sirven para ilustrar el sitio.
- **Buscador de la cabecera:** envía el término a `catalogo/index.html?q=…`; al ser un sitio estático no filtra resultados, pero conserva la estructura del wireframe original.

---

## 8. Créditos y licencias

- **Bootstrap 5.3.3** — © Twitter, Inc. / The Bootstrap Authors, licencia MIT. Archivo `assets/vendor/bootstrap/bootstrap.min.css`.
- **Sora** e **Inter** — fuentes de código abierto (SIL Open Font License), descargadas desde Fontsource y autoalojadas en `assets/fonts/`.
- **Iconos, ilustraciones y logotipo** — SVG originales elaborados para este proyecto.
- El nombre y la identidad de Inkafarma se usan únicamente con fines académicos y no implican relación comercial alguna.

---

**Evaluación final — Desarrollo Web (IDAT) · 2026**
