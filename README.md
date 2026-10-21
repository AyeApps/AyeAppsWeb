# AyeAppsWeb — Corporate Web & Atelier Showcase

![Next.js 16](https://img.shields.io/badge/Next.js-16_App_Router-black?style=flat-square&logo=next.js&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-v4_Atelier-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat-square&logo=typescript&logoColor=white)
![SEO & Metadata](https://img.shields.io/badge/SEO-OpenGraph_+_llms.txt-47A248?style=flat-square)

**AyeAppsWeb** es el portal público corporativo y catálogo de producto del ecosistema **AyeApps** ([`ayeapps.com`](https://ayeapps.com)). Diseñado bajo la estética *The Precision Atelier*, sirve como plataforma de marketing, exhibición de ingeniería, captación de clientes y punto de entrada a las aplicaciones del ecosistema.

---

## Por qué este Stack

- **Next.js 16 (App Router) + React 19:** Permite Server Components para un primer renderizado ultra rápido (TTFB óptimo), generación estática (SSG) de páginas de contenido y Server-Driven Metadata sin penalizar el bundle de JavaScript del cliente.
- **Tailwind CSS v4:** Motor CSS basado en variables de diseño nativas y compilación instantánea vía `@tailwindcss/postcss`, implementando los tokens de color *Atelier* (`Cyber-Amber #FE9D01`, `Obsidiana #050505`, `Paper White #fafafa`).
- **Internacionalización Dinámica (`/[lang]`):** Ruteo multilingüe nativo sin librerías pesadas en cliente, optimizando el rastreo y posicionamiento internacional en motores de búsqueda.
- **Arquitectura de Metadatos & Agentic Browsing:** Generación programática de `sitemap.ts`, `robots.ts`, `manifest.ts` e imágenes sociales dinámicas con `opengraph-image.tsx`, además del soporte para agentes de IA mediante `llms.txt`.

---

## Arquitectura y Flujo de Entrega

```mermaid
graph LR
    User["Visitante / Bot IA"] --> CDN["Cloudflare Edge CDN"]
    CDN --> NextServer["Next.js 16 App Router (Node 22)"]
    
    subgraph App_Layers ["Capas del Portal"]
        NextServer --> I18n["/[lang] Dynamic Route (ES/EN)"]
        NextServer --> SEO["Robots, Sitemap & OpenGraph"]
        NextServer --> LLM["llms.txt & Structured Data"]
        NextServer --> UI["Atelier Design Tokens (Tailwind v4)"]
    end
    
    UI --> Ecosystem["Redirección a Apps (Tasks, Finance, Video)"]
```

---

## Estructura del Proyecto

```
ayeappsweb/
├── public/                  # Assets estáticos, logos, favicons, llms.txt
├── src/
│   ├── app/
│   │   ├── [lang]/          # Páginas localizadas (Home, Apps, Servicios, Contacto)
│   │   ├── globals.css      # Tokens de diseño Atelier, animaciones y reset
│   │   ├── layout.tsx       # Layout raíz, fuentes Geist y providers
│   │   ├── manifest.ts      # Web App Manifest PWA
│   │   ├── opengraph-image.tsx # Generador dinámico de tarjetas OpenGraph
│   │   ├── page.tsx         # Redirección y detección de idioma
│   │   ├── robots.ts        # Reglas de indexación para crawlers
│   │   └── sitemap.ts       # Mapa del sitio autogenerado
│   ├── components/          # Componentes modulares (Hero, Navbar, Footer, Cards)
│   └── lib/                 # Utilidades de formato y constantes
├── Dockerfile               # Multi-stage standalone Node.js runner
├── next.config.ts           # Configuración de Next.js y optimizaciones de build
├── package.json             # Dependencias y scripts
└── tsconfig.json            # Configuración estricta de TypeScript
```

---

## Variables de Entorno

Crea un archivo `.env.local` en la raíz para desarrollo:

```env
# URL base del sitio
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# API de autenticación y cuentas (opcional para integraciones)
NEXT_PUBLIC_AUTH_API=http://localhost:8000/api/v1

# Access key pública de Web3Forms para el formulario de contacto, se inyecta en tiempo de build y también debe estar en las variables de build de Cloudflare
NEXT_PUBLIC_WEB3FORMS_KEY=tu-access-key-aqui
```

---

## Inicio Rápido

### Prerrequisitos
- Node.js 20+ o 22+
- npm o pnpm

### 1. Instalación de Dependencias
```bash
npm install
```

### 2. Ejecutar en Servidor de Desarrollo
```bash
npm run dev
```

Abre [`http://localhost:3000`](http://localhost:3000) en tu navegador.

### 3. Compilación de Producción
```bash
# Verificar tipos y compilar bundle optimizado
npm run build

# Iniciar servidor de producción local
npm run start
```

### 4. Despliegue con Docker (Standalone)
```bash
docker build -t ayeapps-web:latest .
docker run -p 3000:3000 ayeapps-web:latest
```

---

## Optimizaciones SEO y Accesibilidad

- **Core Web Vitals:** Fuentes locales autohospedadas (`next/font`), cero layout shift (CLS 0.0) e interactividad inmediata.
- **Rutas de Metadatos:**
  - `sitemap.xml`: Generado dinámicamente según idiomas disponibles.
  - `robots.txt`: Reglas limpias para buscadores y crawlers de IA.
  - `llms.txt`: Manifiesto para consumo por modelos de lenguaje y agentes de búsqueda.
