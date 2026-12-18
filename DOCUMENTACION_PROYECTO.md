# Documentación Técnica del Proyecto — BIOCY Corporation Web

> **Propósito de este documento:** servir como guía técnica completa y autocontenida para cualquier desarrollador que tome este proyecto. Describe con precisión qué se construyó, cómo está estructurado el código, qué decisiones técnicas se tomaron (y por qué), cómo editar contenido o agregar funcionalidades y cómo funciona el despliegue automático a producción.

---

## 1. Visión General y Entorno en Producción

**BIOCY Corporation** (`@biocy_corp`, Colombia) es una empresa multidisciplinaria de ingeniería biónica enfocada en prótesis accesibles para animales y seres humanos. Este proyecto es su **sitio web oficial y plataforma de preventa** para el **Lote Piloto V1.0** de sus dos líneas de prototipos:
- **Alfa V1.0**: prótesis canina delantera tipo *blade* con encaje en fibra de carbono (acabados *Violeta Prototipo* y *Gris Técnico / Negro*).
- **Mano V1.0**: prótesis biónica humana con articulación independiente en dedos y pulgar y socket en fibra de carbono (acabados *Edición Prototipo* y *Edición Negro / Gris*).

| Recurso | Detalle |
| :--- | :--- |
| **Sitio en producción** | `https://biocy.co/` (con SSL automático vía Cloudflare) |
| **Repositorio GitHub** | `https://github.com/biocycorp/biocy_v1` (rama principal: `main`) |
| **Hosting / CDN** | Cloudflare Workers / Pages Static Assets (deploy automático en cada `push` a `main`) |
| **Registrador de dominio** | Namecheap (Nameservers delegados a Cloudflare) |
| **Captura de formularios** | Web3Forms (`https://api.web3forms.com/submit`) con consentimiento obligatorio Ley 1581 de 2012 |
| **Idiomas soportados** | Español (`es`, por defecto) e Inglés (`en`), con cambio instantáneo en cliente |

---

## 2. Stack Tecnológico y Dependencias

El proyecto es una **SPA estática** construida sin frameworks CSS pesados (todo el CSS es nativo, modular por componente y basado en CSS Custom Properties), priorizando velocidad de carga, control total de animaciones y facilidad de mantenimiento.

### Dependencias de producción (`package.json`)
- **`react` (`^19.0.0`)** y **`react-dom` (`^19.0.0`)**: librería de UI.
- **`framer-motion` (`^12.6.0`)**: animaciones de entrada al viewport (`whileInView`), transiciones del modal y crossfade de imágenes (`AnimatePresence`), parallax suave en Hero y Footer (`useScroll` + `useTransform`).
- **`lenis` (`^1.2.3`)**: scroll suave por inercia en escritorio (desactivado automáticamente si el sistema reporta `prefers-reduced-motion: reduce`).

### Herramientas de desarrollo
- **`vite` (`^6.2.0`)** + **`@vitejs/plugin-react` (`^4.3.4`)**: bundler y servidor de desarrollo HMR.
- **`typescript` (`~5.7.2`)** en modo `strict: true` (`tsconfig.json`).
- **Google Fonts** (cargadas en `index.html`):
  - `Orbitron` (`600`, `700`) — títulos display, cifras y marcas.
  - `Montserrat` (`400`, `500`, `600`, `700`) — cuerpo e interfaz.
  - `Space Mono` (`400`, `700`) — etiquetas técnicas, índices y metadatos.

---

## 3. Estructura Completa del Proyecto

```text
BIOCYweb/
├── .gitignore                          # Ignora node_modules/, dist/, .env*, *.tsbuildinfo e Imagenes/
├── index.html                          # Punto de entrada HTML, Google Fonts y preload del poster del Hero
├── package.json                        # Scripts (dev, build, preview) y dependencias (biocy-corporation-web)
├── package-lock.json                   # Lockfile determinístico de npm
├── tsconfig.json                       # Configuración TypeScript (strict, ES2020, jsx: react-jsx)
├── vite.config.ts                      # Configuración Vite (outDir: 'dist', sourcemap: false)
├── README.md                           # Resumen rápido de inicio y despliegue
├── DOCUMENTACION_PROYECTO.md           # Esta documentación técnica completa
├── Imagenes/                           # (Solo local, ignorada en Git) Carpeta con originales sin comprimir
├── public/
│   └── assets/
│       └── biocy/                      # 12 archivos multimedia optimizados servidos estáticamente en /assets/biocy/*
└── src/
    ├── main.tsx                        # Montaje de React + carga de tokens.css y global.css
    ├── App.tsx                         # Envoltorio LanguageProvider + layout principal + estado del PreorderModal
    ├── vite-env.d.ts                   # Tipos de Vite (import.meta.env)
    ├── context/
    │   └── LanguageContext.tsx         # Contexto i18n (es | en), persistencia en localStorage y SEO dinámico
    ├── data/
    │   └── siteContent.ts              # Única fuente de verdad de textos, rutas de imágenes y traducciones ES/EN
    ├── hooks/
    │   └── useLenis.ts                 # Inicialización y limpieza de Lenis smooth scroll
    ├── styles/
    │   ├── tokens.css                  # Variables CSS del sistema de diseño (colores, fuentes, radios, ancho)
    │   └── global.css                  # Reset, scrollbar personalizado, utilidades compartidas (.cta-pill, .section-h2)
    └── components/
        ├── Navbar.tsx / .css           # Botón flotante superior derecho "Menú" con despliegue CSS grid-template-rows
        ├── LanguageToggle.tsx / .css   # Selector flotante inferior derecho "ES | EN"
        ├── HeroSection.tsx / .css      # Hero con video en bucle, logo completo, pilares y CTA principal
        ├── ProofSection.tsx / .css     # Barra arquitectónica de 6 disciplinas + tarjeta de Misión
        ├── BenefitsSection.tsx / .css  # Bento Grid de 5 bloques + contador dinámico live (+14,800)
        ├── ProductSection.tsx / .css   # Bloques de preventa de Alfa V1.0 y Mano V1.0
        ├── GallerySection.tsx / .css   # Cabecera sticky con logo completo + mosaico editorial de prototipos
        ├── TestimonialsSection.tsx/.css# Sello "EST. 2019" + 3 tarjetas de equipo/aliados (Ing. Sara Eraso y Amperi Solutions)
        ├── BlogSection.tsx / .css      # Sección "BIOCY Insights" (bitácora de desarrollo)
        ├── FaqSection.tsx / .css       # Acordeón de 8 preguntas frecuentes + fotografía lateral
        ├── Footer.tsx / .css           # Tarjeta oscura con enlaces, redes sociales y wordmark SVG "BIOCY" edge-to-edge
        ├── PreorderModal.tsx / .css    # Modal de preventa en 2 columnas conectado a Web3Forms + check Ley 1581
        └── Icons.tsx                   # Íconos SVG inline reutilizables (sin librería externa de íconos)
```

---

## 4. Arquitectura, Flujo de Datos y Sistema Bilingüe (i18n)

### Jerarquía de componentes

```mermaid
flowchart TD
    Main["main.tsx (tokens.css + global.css)"] --> App["App.tsx"]
    App --> LangProv["LanguageProvider (ES / EN + localStorage)"]
    LangProv --> Shell["AppShell (useLenis + estado preorderOpen/preorderProduct)"]
    Shell --> Nav["Navbar (Menú flotante)"]
    Shell --> LangBtn["LanguageToggle (ES | EN flotante)"]
    Shell --> MainTag["<main id='main'>"]
    Shell --> Footer["Footer (#contacto)"]
    Shell --> Modal["PreorderModal (Web3Forms + Ley 1581)"]

    MainTag --> Hero["HeroSection (#inicio)"]
    MainTag --> Proof["ProofSection (#mision)"]
    MainTag --> Benefits["BenefitsSection (#vision)"]
    MainTag --> Product["ProductSection (#productos: #alfa-v1, #mano-v1)"]
    MainTag --> Gallery["GallerySection"]
    MainTag --> Team["TestimonialsSection (#equipo)"]
    MainTag --> Blog["BlogSection (#insights)"]
    MainTag --> Faq["FaqSection (#faq)"]
```

### Cómo funciona el sistema i18n (`src/context/LanguageContext.tsx` y `src/data/siteContent.ts`)
1. **Diccionario tipado único:** `siteContent.ts` exporta `siteContentByLang: Record<'es' | 'en', SiteContent>`. El tipo `SiteContent` se infiere directamente de `esContent`, lo que obliga en tiempo de compilación (`tsc -b`) a que `enContent` tenga **exactamente las mismas claves** que español. Si falta una traducción, TypeScript falla el build.
2. **Persistencia y metadatos:** `LanguageProvider` lee la preferencia desde `localStorage.getItem('biocy_lang')` (por defecto `'es'`). Cada vez que el usuario cambia de idioma:
   - Actualiza `document.documentElement.lang` (`'es'` o `'en'`).
   - Actualiza `document.title` y `<meta name="description">`.
   - Guarda la selección en `localStorage`.
3. **Consumo:** cada componente llama `const { content } = useLanguage();`. No existen textos visibles hardcodeados fuera de `siteContent.ts`.
4. **Estado sincronizado en el modal:** `PreorderModal` guarda el acabado seleccionado como índice numérico (`editionIndex: 0 | 1`) en lugar de comparar el texto del label; así, si el usuario cambia de `ES` a `EN` con el modal abierto, mantiene el mismo acabado y fotografía sin reiniciarse.

### Flujo de estado del modal de preventa
- El estado `preorderOpen: boolean` y `preorderProduct: 'alfa-v1' | 'mano-v1'` vive en `App.tsx`.
- `HeroSection` abre el modal preseleccionando `'alfa-v1'`.
- `ProductSection` abre el modal preseleccionando el producto del botón presionado (`'alfa-v1'` o `'mano-v1'`).

---

## 5. Sistema de Diseño y Tokens CSS (`src/styles/tokens.css`)

La paleta aplica una regla **60% superficies claras / 30% negros y textos neutros / 10% acentos púrpura y magenta**, validada en contraste **WCAG AA/AAA**:

| Token CSS | Valor | Rol en la interfaz |
| :--- | :--- | :--- |
| `--color-white` | `#ffffff` | Fondo general, tarjetas principales |
| `--color-surface` | `#f6f4f8` | Gris lavanda suave (fondos de secciones, contenedor FAQ y Misión) |
| `--color-accent-soft` | `#f3e8ff` | Lavanda pastel (tarjeta de contador del Bento, badges sobre blanco) |
| `--color-border` | `#e8e1ee` | Filetes divisorios y bordes sutiles |
| `--color-black` | `#12020b` | Negro obsidiana (títulos H1–H3, botones flotantes, barra oscura del Bento) |
| `--color-black-50` | `#4a3f48` | Gris ciruela oscuro (cuerpo de texto, subtítulos, respuestas FAQ) |
| `--color-brand-dark` | `#3b0422` | Vino profundo (degradado del Footer y tarjeta Hoja de Ruta) |
| `--color-accent` | `#9d34f5` | Violeta prototipo (botones primarios, badges sobre foto, idioma activo) |
| `--color-accent-hover` | `#7419c4` | Púrpura profundo (palabras acentuadas en títulos, cifras y estados `:hover`) |
| `--color-magenta` | `#d4007a` | Magenta BIOCY (extremo del degradado `--biocy-gradient`) |
| `--biocy-gradient` | `linear-gradient(135deg, #9d34f5 0%, #d4007a 100%)` | Hover del botón CTA principal `.cta-pill--primary` |
| `--container-max` | `1200px` | Ancho máximo del contenido centrado |

### Breakpoints y estilos globales (`src/styles/global.css`)
- **Breakpoint móvil principal:** `@media (max-width: 809.98px)`.
- **Breakpoint tablet (ajustes puntuales):** `810px` a `1100px` / `1180px`.
- **Breakpoint portátil compacto en Hero:** `@media (min-width: 810px) and (max-height: 760px)`.
- **Scrollbar personalizado:** `6px` de ancho, track transparente, thumb redondeado `rgba(18, 2, 11, 0.22)` que cambia a violeta en `:hover`, compatible con WebKit y Firefox (`scrollbar-width: thin`).
- **Clases utilitarias reutilizables:** `.cta-pill`, `.cta-pill--primary`, `.cta-pill--secondary`, `.eyebrow-pill`, `.section-h2`, `.section-subtitle`, `.text-accent`, `.keycap-pill`.

---

## 6. Desglose Técnico Sección por Sección

| # | Componente | Ancla (`id`) | Comportamiento y detalles técnicos clave |
| :--- | :--- | :--- | :--- |
| 1 | `Navbar` | — | Fijo arriba a la derecha (`z-index: 20`). Usa transición pura CSS `grid-template-rows: 0fr → 1fr` (`0.34s cubic-bezier(0.22, 1, 0.36, 1)`) en lugar de Framer Motion `layout` para eliminar cualquier lag. Cierra con `Escape` o clic fuera. |
| 2 | `LanguageToggle` | — | Pill flotante fija abajo a la derecha (`z-index: 40`, debajo del modal `z-index: 100`). Alterna `ES` / `EN` con `aria-pressed`. |
| 3 | `HeroSection` | `#inicio` | **Desktop:** `height: 100vh` (`min-height: 580px`, `max-height: 940px`) con video `16:9` (`aspect-ratio: 16/9`, `max-width/height: 100%`) difuminado en sus 4 bordes con `mask-image` + `mask-composite: intersect` sobre `#f6f6f7`, garantizando que el perro, la prótesis violeta, el titular `Beyond The Evolution` y el CTA siempre entren completos en pantalla. **Móvil:** `height: 100svh` en 3 bloques verticales sin texto encima de la prótesis (usa `100svh` y no `100dvh` para evitar el zoom en Chrome móvil al ocultar la barra de URL). Incluye `IntersectionObserver` que pausa el video al salir de pantalla (`0%` CPU/GPU en el resto del sitio). |
| 4 | `ProofSection` | `#mision` | Grilla arquitectónica de **6 disciplinas** (`01` a `06`: *Biónica, Biomedicina, Biomecánica, Electrónica, Diseño Industrial, Prototipado 3D*) en layout `6×1` (desktop), `3×2` (tablet) y `2×3` (móvil). Debajo, tarjeta de Misión con `mano-v1-enbrazo.jpeg` encuadrada en `object-position: center 92%` para mostrar socket y mano completos. |
| 5 | `BenefitsSection` | `#vision` | Bento Grid de 5 tarjetas: (1) Hoja de ruta `2019→2030`, (2) foto macro `mano-v1-2.jpeg`, (3) tarjeta vertical `Prototipos V1.0 · 2 líneas` con etiqueta tipográfica sutil, (4) tarjeta lavanda con componente `DemandCounter` que hace conteo inicial `0 → +14,800` al entrar en viewport y luego fluctúa continuamente en vivo (`+1, -2, +3, -1...` entre `14,775` y `14,855`) con `tabular-nums`, y (5) barra tipográfica oscura `BEYOND THE EVOLUTION · LOTE 01`. |
| 6 | `ProductSection` | `#productos`, `#alfa-v1`, `#mano-v1` | Dos filas alternadas (imagen izquierda / derecha). `Alfa V1.0` usa `cover` (`center 45%`); `Mano V1.0` usa `imageFit: 'contain'` sobre `#f5f5f5` para evitar recortes de los dedos en cualquier ancho. Cada botón abre `PreorderModal` preseleccionando su prototipo. |
| 7 | `GallerySection` | — | Cabecera `position: sticky` con `logo-biocy-completo.png` + mosaico asimétrico de 4 filas con animaciones `whileInView` escalonadas. |
| 8 | `TestimonialsSection` | `#equipo` | Sello tipográfico con filetes `EST. 2019 | INGENIERÍA MULTIDISCIPLINARIA · COLOMBIA` + 3 tarjetas de credibilidad: **Ing. Sara Eraso** (tarjetas 1 y 2, retrato `ing-sara.jpeg` en `contain` / `center bottom`) y **Amperi Solutions** (tarjeta 3). |
| 9 | `BlogSection` | `#insights` | Bitácora editorial con 1 tarjeta destacada izquierda y 2 apiladas a la derecha, más enlace externo a `@biocy_corp` en Instagram. |
| 10 | `FaqSection` | `#faq` | 8 preguntas frecuentes en acordeón animado (`AnimatePresence`) con primera pregunta abierta por defecto + fotografía lateral `mano-v1-gris-enbrazo.jpeg`. |
| 11 | `Footer` | `#contacto` | Tarjeta oscura con efecto sutil de escala al scroll, enlaces de navegación, redes (`Instagram` y `Threads`), y wordmark `BIOCY` renderizado como `<svg viewBox="0 0 1200 232">` con `<linearGradient>` vertical para ocupar de borde a borde sin recortes. |
| 12 | `PreorderModal` | — | Dossier compacto de 2 columnas (`569px` alto en desktop / `637px` en móvil `390×844`, sin scroll). Columna izquierda: vista previa fotográfica reactiva que cambia con `AnimatePresence` según prototipo y acabado. Columna derecha: pasos `01 / PROTOTIPO`, `02 / ACABADO` (muestras de color duales), `03 / RESERVA`, check obligatorio **Ley 1581 de 2012**, campo honeypot oculto `.preorder-hp` y envío directo a Web3Forms. |

---

## 7. Inventario Multimedia y Optimización de Video

Todos los archivos públicos viven en `public/assets/biocy/` y están 100% referenciados (cero archivos huérfanos):

| Archivo | Tamaño | Uso en la web |
| :--- | ---: | :--- |
| `hero-alfa-v1.webm` | `316.8 KB` | Video principal del Hero (VP9, sin audio, comprimido −84% desde `1.96 MB`) |
| `hero-alfa-v1.mp4` | `353.2 KB` | Fallback universal H.264 `+faststart` para Safari/iOS (sin audio, −82%) |
| `hero-alfa-v1-poster.webp` | `38.3 KB` | Cuadro 0 exacto del video, precargado con `fetchpriority="high"` en `index.html` |
| `hero-alfa-v1.jpeg` | `1,396.7 KB` | Galería fila 3 izquierda (`img1`) |
| `alfa-v1-gris-chihuahua.jpeg` | `1,789.1 KB` | Producto Alfa V1.0, Galería (`img5`), Credibilidad tarjeta 3, Modal preview |
| `alfa-v1-labrador.jpeg` | `1,710.4 KB` | Bento (`linesCard`), Galería (`img2`), Insights destacado, Modal preview |
| `mano-v1-2.jpeg` | `2,147.0 KB` | Bento (`macroCard`), Producto Mano V1.0, Galería (`img4`), Insights 1, Modal preview |
| `mano-v1-enbrazo.jpeg` | `2,085.5 KB` | Misión (`ProofSection`), Galería (`img3`) |
| `mano-v1-gris-enbrazo.jpeg` | `1,510.5 KB` | Galería (`heroWide`), Insights 2, FAQ foto derecha, Modal preview |
| `ing-sara.jpeg` | `1,537.4 KB` | Credibilidad tarjetas 1 y 2 (`Ing. Sara Eraso`) |
| `logo-biocy-black.png` | `4,873.0 KB` | Favicon, pill superior de Misión y avatar de firma de Misión |
| `logo-biocy-completo.png` | `3,793.3 KB` | Logo principal del Hero y cabecera sticky de Galería |

### Comandos FFmpeg usados para optimizar el video del Hero
Si en el futuro se reemplaza el video del Hero, ejecutar estos 3 comandos para mantener la carga rápida:

```powershell
# 1. WebM VP9 principal (sin audio)
ffmpeg -y -i "video_original.mp4" -an -c:v libvpx-vp9 -crf 32 -b:v 0 -row-mt 1 -deadline good -cpu-used 2 -pix_fmt yuv420p "public/assets/biocy/hero-alfa-v1.webm"

# 2. MP4 H.264 faststart fallback (Safari/iOS)
ffmpeg -y -i "video_original.mp4" -an -c:v libx264 -profile:v main -level 3.1 -crf 24 -preset slow -movflags +faststart -pix_fmt yuv420p "public/assets/biocy/hero-alfa-v1.mp4"

# 3. Póster instantáneo WebP del primer fotograma
ffmpeg -y -i "video_original.mp4" -vframes 1 -q:v 85 "public/assets/biocy/hero-alfa-v1-poster.webp"
```

---

## 8. Integración de Reservas (Web3Forms + Ley 1581)

- **Archivo:** `src/components/PreorderModal.tsx`
- **Endpoint:** `https://api.web3forms.com/submit`
- **Clave de acceso:** toma `import.meta.env.VITE_WEB3FORMS_KEY` si está definida en entorno, o usa el fallback configurado en producción (`04542bdc-8199-447a-ac3b-f2ea86543169`). *(Nota: en Web3Forms la `access_key` está diseñada para ser pública en frontend; para mayor seguridad conviene restringir el dominio permitido a `biocy.co` en el panel de Web3Forms).*
- **Formato de envío:** `FormData` nativo (sin cabecera `Content-Type: application/json`), lo cual evita preflights CORS `OPTIONS` y sigue la especificación oficial de Web3Forms para React.
- **Campos enviados al correo:**
  - `subject`: `[BIOCY Preventa] Nueva reserva de <Prototipo> — <Nombre>`
  - `from_name`: `BIOCY Corporation Web`
  - `replyto`: correo del cliente (permite responderle directamente desde Gmail/Outlook)
  - `Prototipo`, `Acabado`, `Nombre`, `WhatsApp_Telefono`, `Correo`, `Ciudad_y_Notas`, `Idioma`, `Autorizacion_Ley_1581`
- **Protección antispam:** campo honeypot oculto (`name="website"`). Si un bot lo rellena, el modal simula éxito sin llamar a la API.
- **Entrega a bandeja principal:** configurar un filtro en Gmail/Outlook con `De: noreply@web3forms.com` + `Asunto: [BIOCY Preventa]` → **No enviar nunca a Spam** + mover/etiquetar en carpeta **`PREVENTA`**.

---

## 9. Desarrollo Local, Despliegue y Playbook de Cambios Comunes

### Comandos principales (requiere Node.js ≥ 18)
```powershell
# Instalar dependencias
npm install

# Servidor local con HMR (http://localhost:5173/)
npm run dev

# Verificación de tipos TypeScript + build de producción en dist/
npm run build

# Previsualizar el build compilado de dist/
npm run preview
```

### Despliegue automático (GitHub → Cloudflare)
Cada `git push origin main` dispara automáticamente el build y despliegue hacia **`https://biocy.co/`**:
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Root directory:** raíz del repositorio *(vacío)*
- **Variables de entorno requeridas:** ninguna obligatoria *(opcional: `VITE_WEB3FORMS_KEY` si se desea sobreescribir la clave en preview/prod)*.

> **ADVERTENCIA CRÍTICA DE CLOUDFLARE:** **NO crear** un archivo `public/_redirects` con la regla `/* /index.html 200`. Cloudflare Workers/Pages Static Assets elimina automáticamente `.html` y rechaza esa regla con el error **`[code: 100324] Infinite loop detected`**. Como el sitio usa navegación por anclas (`#inicio`, `#alfa-v1`, `#faq`), no necesita `_redirects`.

### Recetas rápidas para cambios frecuentes
- **Editar cualquier texto (ES o EN):** abrir `src/data/siteContent.ts` y editar la propiedad correspondiente tanto en `esContent` como en `enContent`.
- **Agregar un nuevo producto (ej. `Beta V1.0`):**
  1. Agregar la imagen optimizada en `public/assets/biocy/`.
  2. Extender el tipo `PreorderProductId` en `src/data/siteContent.ts` (ej. `'alfa-v1' | 'mano-v1' | 'beta-v1'`).
  3. Añadir la entrada en `products` y en `modal.specs` dentro de `esContent` y `enContent`.
  4. Añadir los swatches e imágenes de vista previa en `EDITION_VISUALS` dentro de `src/components/PreorderModal.tsx`.
- **Migrar el formulario a backend propio (Supabase, Resend o CRM):** reemplazar únicamente el cuerpo de `handleSubmit` en `src/components/PreorderModal.tsx`; toda la validación, estado de carga, honeypot y consentimiento Ley 1581 ya están desacoplados y listos.

---

## 10. Trampas Técnicas Resueltas (*Gotchas*) y Mejoras Recomendadas

### Problemas ya resueltos (no revertir accidentalmente)
1. **Zoom indeseado en Chrome móvil al hacer scroll:** causado por usar `height: 100dvh` en `.hero` (se redimensiona cuando Chrome oculta la barra de direcciones). Se solucionó usando exclusivamente **`height: 100svh`** en `@media (max-width: 809.98px)`.
2. **Video congelado en PCs Windows con modo rendimiento (`VisualFXSetting = 2`):** Windows reporta `prefers-reduced-motion: reduce`, lo que pausaba el video del Hero. En `HeroSection.tsx` se fuerza `defaultMuted = true`, `muted = true`, `loop = true` y reproducción en montaje + `canplay`, manteniendo la pausa fuera de pantalla con `IntersectionObserver`.
3. **Bordes visibles del video `16:9` en monitores anchos o portátiles cortos:** aplicar `mask-image` sobre un `<video>` con `width: 100%; height: 100%; object-fit: contain` no difumina los bordes internos del letterbox. Se resolvió dando al `<video>` su propio `aspect-ratio: 16 / 9; width: auto; height: auto; max-width: 100%; max-height: 100%` para que la máscara actúe directamente sobre el borde real del video.
4. **Lag en el menú desplegable:** combinar Framer Motion `layout` con `AnimatePresence` + `backdrop-filter` causaba saltos FLIP. Se reemplazó por CSS puro `grid-template-rows: 0fr → 1fr`.
5. **Pruebas automatizadas con Web3Forms:** el WAF de Cloudflare en `api.web3forms.com` devuelve `403` a navegadores headless (`Playwright`) y `curl`/`Invoke-WebRequest`. En tests automatizados interceptar `**/api.web3forms.com/submit` con mock, y probar entregas reales en navegador humano.

### Backlog recomendado para la siguiente fase (ordenado por impacto)
1. **Compresión de imágenes estáticas (Alto impacto en velocidad móvil):** aunque el video del Hero ya pesa solo `316 KB`, los dos logos PNG (`logo-biocy-black.png` de `4.87 MB` y `logo-biocy-completo.png` de `3.79 MB`) y las fotografías JPEG (`1.4–2.1 MB` cada una) siguen en resolución original de estudio. Redimensionarlos y convertirlos a **WebP** (logos `< 40 KB`, fotos `< 180 KB`) reducirá el peso total de la página en más de **90%**.
2. **SEO y Open Graph para redes sociales:** añadir etiquetas `og:title`, `og:description`, `og:image`, `og:url`, `twitter:card` y `canonical` en `index.html`, además de `public/robots.txt` y `public/sitemap.xml` apuntando a `https://biocy.co/`.
3. **Analítica sin cookies:** activar **Cloudflare Web Analytics** (gratis desde el mismo dashboard de Cloudflare, 1 script ligero) para medir visitas, conversiones del botón `Reservar preventa` y proporción móvil/escritorio.
4. **Correo corporativo saliente `@biocy.co`:** cuando aumente el volumen de preventas, migrar el envío de correos a **Resend** (plan gratis 3,000 correos/mes) verificando SPF/DKIM en Cloudflare DNS para que los correos lleguen desde `preventa@biocy.co` con 0% probabilidad de spam y confirmación automática al cliente.
5. **Política de Tratamiento de Datos en página/modal propio:** enlazar el texto de la casilla de **Ley 1581 de 2012** a un documento completo de política de privacidad de BIOCY Corporation.
