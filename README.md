# BIOCY Corporation — Beyond The Evolution

Sitio web oficial y plataforma de preventa para los prototipos biónicos **Alfa V1.0** (prótesis canina delantera tipo *blade*) y **Mano V1.0** (prótesis biónica humana articulada) de **BIOCY Corporation** (`@biocy_corp`, Colombia) — en producción en **`https://biocy.co/`**.

> **Documentación técnica completa para desarrolladores:** consulta [`DOCUMENTACION_PROYECTO.md`](./DOCUMENTACION_PROYECTO.md) para ver arquitectura, tokens de diseño, flujo i18n, inventario multimedia, integración Web3Forms, despliegue en Cloudflare y guía de mantenimiento.

## Stack
- **React 19** + **TypeScript** + **Vite 6**
- **Framer Motion** + **Lenis** smooth scroll
- **Bilingüe ES / EN** con selector flotante y persistencia en `localStorage`
- **Formulario de preventa** con autorización de datos personales (**Ley 1581 de 2012 — Habeas Data**) conectado a **Web3Forms**

## Inicio rápido en un computador nuevo (3 pasos)
**Requisitos:** Git y Node.js `>= 18` *(recomendado Node 20 LTS; no requiere archivo `.env` para arrancar)*.

```bash
git clone https://github.com/biocycorp/biocy_v1.git
cd biocy_v1
npm ci
npm run dev
```

Abre `http://localhost:5173/` en tu navegador.

## Build y verificación
```bash
npm run typecheck   # Verifica tipos TypeScript sin compilar
npm run build       # Genera la versión de producción en dist/
npm run preview     # Previsualiza el build de dist/ localmente
```

## Despliegue en Cloudflare Pages
1. Conecta este repositorio de GitHub en **Cloudflare Dashboard → Workers & Pages → Create → Pages**.
2. Configuración de build:
   - **Framework preset:** `Vite`
   - **Root directory:** *(dejar vacío / raíz)*
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. Dominio personalizado (Hostinger):
   - En Cloudflare Pages → **Custom domains** → agrega tu dominio y sigue los registros DNS (o delega los nameservers de Hostinger a Cloudflare para SSL automático y CDN global).
