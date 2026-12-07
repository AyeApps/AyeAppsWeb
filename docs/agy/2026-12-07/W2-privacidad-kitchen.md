# W2 — Aviso de privacidad de AyeKitchen

Bloque W2 · rama main · corre en paralelo con W3 (landing de Kitchen; archivos disjuntos) · Claude dejó el texto del aviso en el repo aye-kitchen. App Store Connect pide esta URL: https://ayeapps.com/es/kitchen/privacy.

### PROMPT PARA GEMINI — copiar desde aquí

Objetivo: publicar el aviso de privacidad de la app AyeKitchen en la web de AyeApps (Next.js App Router con export estático, carpeta src/app/[lang]) en /es/kitchen/privacy y /en/kitchen/privacy.

Archivos permitidos (alcance cerrado):
1. Nuevo: src/app/[lang]/kitchen/privacy/page.tsx
2. Nuevo: src/data/kitchenPrivacy.ts
3. src/app/sitemap.ts

Fuente del texto: el archivo "/Volumes/External Disk Sn-001/01-Tech/Code/aye/aye-kitchen/docs/app-store/politica-de-privacidad.md". Es de solo lectura, no lo edites. Usa todo su contenido desde "Última actualización" hasta el final, sin el párrafo que empieza con "Borrador para publicar". El título de la página es "Aviso de privacidad de AyeKitchen".

Lo que ya existe y debe seguirse:
- Patrón de página: src/app/[lang]/contact/page.tsx. De ahí copia la forma de recibir params como promesa, hasLocale con notFound, getDictionary, generateStaticParams con es y en, y generateMetadata con canonical, alternates es/en y openGraph. La página monta Navbar arriba y Footer abajo con dict y lang, igual que contacto.
- Colores solo con los tokens de src/app/globals.css usando la forma de var, como el resto del sitio (surface, surface-raised, foreground, muted, border, accent-amber y sus variantes). Cero hex, rgba o color-mix nuevos.
- No toques es.json ni en.json: los textos de esta página viven en src/data/kitchenPrivacy.ts.
- La ruta src/app/[lang]/kitchen/page.tsx la crea otro agente en paralelo (W3). No la crees ni la toques.

Requisitos:
1. src/data/kitchenPrivacy.ts exporta un objeto con dos idiomas (es y en). Cada idioma tiene el título, la fecha de actualización y una lista de secciones; cada sección tiene un encabezado y una lista de párrafos o viñetas. Las negritas del original se conservan (por ejemplo, separa el texto en negrita en un campo propio o usa una estructura simple, sin meter HTML en cadenas).
2. Español: el texto exacto del archivo fuente. Inglés: traducción fiel y natural al inglés de Estados Unidos, sin agregar ni quitar compromisos. "Aye account" para "cuenta Aye", "AyeApps" sin traducir, y la ley mexicana con su nombre en español entre paréntesis después de la traducción.
3. La página es de lectura: columna centrada de ancho máximo 3xl, título grande, fecha en texto muted, encabezados de sección y párrafos con interlineado cómodo. Al inicio va un enlace "Volver a AyeKitchen" (inglés "Back to AyeKitchen") hacia /[lang]/kitchen, y al final una línea de contacto con enlace mailto a contact@ayeapps.com. Usa la clase font-business (Plus Jakarta, ya definida en globals.css) para el contenido: es la tipografía amable de la marca Kitchen. No uses InteractiveDots, bracket-corners ni geo-badge.
4. Metadata: título "Aviso de privacidad — AyeKitchen" / "Privacy Policy — AyeKitchen", una descripción de una línea en cada idioma y canonical https://ayeapps.com/[lang]/kitchen/privacy.
5. src/app/sitemap.ts: agrega "/kitchen" y "/kitchen/privacy" al arreglo staticPages, con la prioridad por defecto que ya calcula el archivo. No cambies nada más.

Pruebas:
- No ejecutes npm run build: otro agente trabaja en paralelo en el mismo repo y las compilaciones chocarían. Claude compila al auditar.
- Ejecuta npx tsc --noEmit y no debe haber errores nuevos en tus archivos.

Criterios de aceptación:
- /es/kitchen/privacy muestra el aviso completo en español, igual al archivo fuente salvo el párrafo de borrador.
- /en/kitchen/privacy muestra la traducción completa.
- Las dos URLs están en el sitemap.
- Cero colores literales nuevos y cero archivos tocados fuera de los 3 de la lista.

Al terminar:
- Si algo no cuadra con el código (una importación que no existe, un tipo que falla por algo fuera de alcance), detente y pregunta en lugar de cambiar código fuera del alcance.
- No dejes scripts auxiliares: borra cualquier script temporal que hayas creado.
- No reviertas cambios que veas en archivos fuera de tu alcance (otro agente puede estar trabajando), incluidos .codebase-memory/.

### FIN DEL PROMPT PARA GEMINI
