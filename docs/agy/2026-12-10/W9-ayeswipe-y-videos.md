# W9 — AyePhotos pasa a AyeSwipe y menciona videos

Bloque W9 · rama main · en paralelo con P11 (app). Sin push ni despliegue.

### PROMPT PARA GEMINI — copiar desde aquí

Eres el ejecutor del bloque W9 del sitio ayeapps.com (Next.js 16 con `output: 'export'`, estático). La app AyePhotos cambia de nombre a **AyeSwipe** y ahora también limpia videos, y está en español e inglés. Lee PRODUCT.md y DESIGN.md. Usa el grafo para explorar: `~/.local/bin/graphify affected "photos.ts" --depth 2 --graph ~/.graphify/projects/ayeappsweb/graphify-out/graph.json`.

**Alcance:** `src/app/[lang]/photos/`, `src/app/[lang]/swipe/` (nuevo), `src/data/photos.ts`, `src/data/photosPrivacy.ts`, `src/data/projects.ts`, `src/components/photos/`, `src/components/Footer.tsx`, `src/components/ProjectsShowcase.tsx`, `src/app/sitemap.ts`.

**Requisitos:**
1. La landing y la política pasan a vivir en `/{lang}/swipe` y `/{lang}/swipe/privacy`. Mueve las páginas; no renombres carpetas de componentes, datos ni imágenes en `public/photos/`.
2. `/{lang}/photos` y `/{lang}/photos/privacy` siguen respondiendo y mandan a la ruta nueva. Como el sitio es estático, no sirven los redirects de next.config: haz páginas mínimas que redirijan en el navegador, con canonical a la ruta nueva, sin indexar y con un enlace visible por si no hay JavaScript.
3. Todo texto visible "AyePhotos" pasa a "AyeSwipe", en es y en: landing, metadatos, política, pie, portafolio, asunto del correo de soporte. Canonical, alternates, sitemap y enlaces internos usan las rutas nuevas. El sitemap no lista las viejas.
4. La app ahora maneja fotos y videos: ajusta títulos, descripciones y preguntas frecuentes donde corresponda, y quita las frases que dicen que no muestra videos. Los videos se reproducen en la tarjeta, sin sonido al empezar, y la reproducción automática se puede apagar en Ajustes.
5. La app está en español e inglés: corrige las frases que dicen que solo está en español.
6. Política de privacidad: incluye videos donde habla de fotos (acceso, qué se guarda, borrar, soporte), nombra en la lista de preferencias la reproducción automática, y actualiza la fecha a 10 de diciembre de 2026. No inventes recolección de datos: la app no recopila nada. Menciona que antes se llamaba AyePhotos no es necesario.
7. En la política en inglés, el botón de soporte de la app ya está en inglés ("Contact support"): quita la referencia al texto en español.
8. No toques las capturas ni las imágenes.

**Verificación:** `npm run build` pasa; en la salida estática existen las cuatro rutas nuevas y las cuatro viejas en ambos idiomas; no queda "AyePhotos" visible en el HTML generado de esas páginas, inicio y portafolio.

Si algo choca con el alcance, detente y pregunta. No dejes scripts auxiliares. No reviertas cambios que veas fuera de tu alcance (hay archivos de `.codebase-memory` modificados: no los toques). No hagas commit ni push. Termina con un resumen corto.

### FIN DEL PROMPT PARA GEMINI
