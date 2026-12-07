# W3 — Landing de AyeKitchen

Bloque W3 · rama main · corre en paralelo con W2 (aviso de privacidad; archivos disjuntos) · Claude dejó redactados todos los textos en español; el agente traduce al inglés. Esta página es la URL de marketing (https://ayeapps.com/es/kitchen) y la de soporte (https://ayeapps.com/es/kitchen#soporte) en App Store Connect.

### PROMPT PARA GEMINI — copiar desde aquí

Objetivo: crear la landing de la app de iPhone AyeKitchen en la web de AyeApps (Next.js App Router con export estático, carpeta src/app/[lang]) en /es/kitchen y /en/kitchen. AyeKitchen es una app para reposteras que trabajan por pedido desde casa: calcula cuánto cuesta cada receta con los precios reales de sus tiendas y lleva pedidos, cobros e inventario.

Archivos permitidos (alcance cerrado):
1. Nuevo: src/app/[lang]/kitchen/page.tsx
2. Nuevo: src/data/kitchen.ts
3. Nuevos, si los necesitas para no hacer un archivo enorme: componentes dentro de una carpeta nueva src/components/kitchen/ (máximo 4 archivos).

Lo que ya existe y debe seguirse:
- Patrón de página: src/app/[lang]/contact/page.tsx. De ahí copia la forma de recibir params como promesa, hasLocale con notFound, getDictionary, generateStaticParams con es y en, y generateMetadata con canonical, alternates es/en y openGraph. La página monta Navbar arriba y Footer abajo con dict y lang, igual que contacto. Puedes usar ScrollReveal de src/components/ScrollReveal.tsx y los iconos de lucide-react que ya usa el sitio.
- Colores solo con los tokens de src/app/globals.css usando la forma de var (surface, surface-raised, surface-alt, foreground, foreground-inv, muted, border, border-strong, accent-amber, accent-amber-hover, accent-amber-subtle, accent-amber-border). El naranja de la marca Kitchen es justo accent-amber. Cero hex, rgba o color-mix nuevos.
- No toques es.json, en.json, Navbar, Footer, sitemap ni globals.css. Los textos de esta página viven en src/data/kitchen.ts. El sitemap lo actualiza otro agente (W2).
- La ruta src/app/[lang]/kitchen/privacy/ la crea otro agente en paralelo (W2). Solo enlázala; no la crees ni la toques.

Estilo (la marca Kitchen es distinta del resto de AyeApps): amable y fácil, nada técnico ni brutalista. Usa la clase font-business (Plus Jakarta, ya definida en globals.css) en toda la página. Usa esquinas redondeadas generosas (rounded-2xl en tarjetas, rounded-full en botones), mucho aire y frases cortas. No uses geo-badge, bracket-corners, InteractiveDots, texto mono en mayúsculas ni numeración tipo "01 /". Debe verse bien en claro y en oscuro, porque los tokens ya cambian solos.

Requisitos:

1. src/data/kitchen.ts exporta un objeto con es y en con todos los textos de abajo, y además una constante appStoreUrl, que por ahora vale null. Cuando vale null, el botón de descarga se muestra desactivado con el texto de "muy pronto". Cuando tenga una URL, el botón enlaza a ella en una pestaña nueva. Deja un comentario de una línea diciendo que se llenará con https://apps.apple.com/mx/app/id6828682144 cuando Apple apruebe la app.

2. Textos en español (exactos). El inglés es una traducción natural al inglés de Estados Unidos hecha por ti, con el mismo tono cercano: "Aye account" para "cuenta Aye" y los nombres de pestañas de la app entre comillas en español ("Recetas", "Pedidos"), porque la app solo está en español.

   Hero:
   - Etiqueta pequeña: "App para iPhone · Para reposteras"
   - Título: "Cuánto te cuesta de verdad cada pastel."
   - Subtítulo: "Saca el costo real de tus recetas con los precios de tus tiendas, descubre cuánto cobrar para que te quede ganancia y lleva tus pedidos en un solo lugar."
   - Botón principal sin URL: "Muy pronto en el App Store". Botón principal con URL: "Descargar en el App Store".
   - Botón secundario: "Ver cómo funciona", que baja a la sección de funciones.
   - Línea pequeña bajo los botones: "Gratis · Funciona sin internet · Hecha en Querétaro"

   Maqueta del teléfono (a la derecha del hero en escritorio, debajo en móvil; sin imágenes, solo HTML y CSS con tokens): un marco de teléfono redondeado con una tarjeta que imita la pantalla de receta, con estas líneas: "Pastel de chocolate", "Rinde 12 porciones", "Te cuesta $182.40", "Por porción $15.20", y un bloque destacado en accent-amber-subtle: "Te sugerimos cobrar $420", "Te quedan $237.60 de ganancia". Debajo de la tarjeta, una mini lista de 3 ingredientes con su costo: "Harina · 375 g · $9.40", "Cacao · 80 g · $28.00", "Mantequilla · 225 g · $61.50". Es decorativa: marca el bloque con aria-hidden y pon un texto alternativo con sr-only que diga "Ejemplo de la pantalla de costo de una receta".

   Sección de funciones (id "funciones"): título "Todo lo de tu negocio, en tu teléfono." y 4 tarjetas, cada una con un icono de lucide, un título y 3 viñetas:
   - "Costea tus recetas": "Tus ingredientes con su marca, tienda y precio real." / "Escribe en tazas y cucharadas; la app convierte sola." / "Costo por receta, por porción y por pieza."
   - "Lleva tus pedidos": "Fecha y hora de entrega, cliente y anticipo." / "Pendiente, en proceso, entregado." / "Cuántas tandas necesitas para cada pedido."
   - "Tu dinero en orden": "Lo que ya cobraste y lo que te deben." / "Tus gastos del mes." / "Cuánto ganas en cada pedido."
   - "Inventario y compras": "Lo que tienes en tu alacena, con aviso cuando se acaba." / "Lista de compras a partir de tus pedidos." / "En qué tienda te sale más barato."

   Franja "Hecha para la cocina", 3 puntos en fila (en columna en móvil), cada uno con icono, título y una frase:
   - "Funciona sin internet": "Todo se guarda y se calcula en tu teléfono."
   - "Respaldo automático": "Tu información se respalda sola en tu cuenta Aye."
   - "Fotos de referencia": "Guarda cómo queda una receta o el empaque de una marca."

   Sección de preguntas y soporte (id "soporte"): título "Preguntas frecuentes" y estas preguntas como acordeón accesible con details y summary nativos (sin JavaScript):
   - "¿Cuánto cuesta?": "AyeKitchen es gratis."
   - "¿Necesito internet?": "Solo para entrar la primera vez. Después todo funciona sin conexión, y tu respaldo se envía cuando vuelve el internet."
   - "¿Dónde se guarda mi información?": "En tu teléfono. Además, la app guarda un respaldo automático en tu cuenta Aye para que no pierdas nada si cambias de teléfono."
   - "¿Funciona en Android?": "Por ahora solo en iPhone."
   - "¿Cómo borro mis datos o mi cuenta?": "En la app, toca el ícono de tu cuenta en Inicio. Ahí puedes borrar tus datos de AyeKitchen o eliminar tu cuenta Aye por completo."
   - "Tengo un problema o una idea": "Escríbenos a contact@ayeapps.com o por WhatsApp y te respondemos en menos de 24 horas." Esta respuesta lleva dos enlaces: mailto a contact@ayeapps.com y https://wa.me/524421071561 en pestaña nueva (es el mismo WhatsApp que ya usa la página de contacto).

   Cierre: título "Haz tus cuentas en minutos, no en una libreta.", el mismo botón de descarga que el hero, y debajo una fila de enlaces pequeños: "Aviso de privacidad" hacia /[lang]/kitchen/privacy, "Soporte" hacia #soporte y "Contacto" hacia /[lang]/contact.

3. Metadata: título "AyeKitchen — Costos y pedidos para reposteras" (inglés "AyeKitchen — Costs and orders for home bakers"), una descripción de una o dos líneas en cada idioma basada en el subtítulo, canonical https://ayeapps.com/[lang]/kitchen y openGraph con siteName AyeApps.

4. Accesibilidad: un solo h1 (el título del hero), h2 por sección, el botón desactivado con aria-disabled y sin enlace, el foco visible en enlaces y botones, y contraste suficiente (texto sobre accent-amber en color oscuro, como hacen los botones existentes con hover a accent-amber).

5. Responsivo: probado mentalmente a 375 px y a 1280 px. Las 4 tarjetas en una columna en móvil, dos en tablet y dos o cuatro en escritorio. El hero en una columna en móvil.

Pruebas:
- No ejecutes npm run build: otro agente trabaja en paralelo en el mismo repo y las compilaciones chocarían. Claude compila al auditar.
- Ejecuta npx tsc --noEmit y no debe haber errores nuevos en tus archivos.

Criterios de aceptación:
- /es/kitchen y /en/kitchen muestran todas las secciones con los textos de este spec.
- Con appStoreUrl en null, el botón de descarga está desactivado y dice "Muy pronto en el App Store".
- /es/kitchen#soporte baja a las preguntas frecuentes.
- El enlace de privacidad apunta a /[lang]/kitchen/privacy.
- Cero colores literales nuevos, cero archivos tocados fuera de los permitidos y cero dependencias nuevas.

Al terminar:
- Si algo no cuadra con el código (una importación que no existe, un tipo que falla por algo fuera de alcance), detente y pregunta en lugar de cambiar código fuera del alcance.
- No dejes scripts auxiliares: borra cualquier script temporal que hayas creado.
- No reviertas cambios que veas en archivos fuera de tu alcance (otro agente puede estar trabajando), incluidos .codebase-memory/.

### FIN DEL PROMPT PARA GEMINI
