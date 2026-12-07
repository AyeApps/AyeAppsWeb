# W1 — Textos de hero, servicios y contacto

Bloque W1 · rama main · sin bloques en paralelo · Claude dejó redactados todos los textos nuevos abajo; agy solo los coloca. Origen: notas del usuario del 2026-12-07 (hero poco claro, métricas que no se entienden, servicios confusos, "1 a 1 con ingenieros" fuera).

### PROMPT PARA GEMINI — copiar desde aquí

Objetivo: cambiar textos de la web de AyeApps (Next.js, App Router, carpeta src/app/[lang]) para que un cliente no técnico entienda qué ofrecemos. Es un cambio de contenido: no cambies estilos, colores, animaciones ni estructura salvo el único ajuste de layout del requisito 4.

Archivos permitidos (alcance cerrado, no toques ningún otro):
1. src/app/[lang]/dictionaries/es.json
2. src/app/[lang]/dictionaries/en.json
3. src/data/projects.ts
4. src/app/[lang]/page.tsx
5. src/app/[lang]/services/page.tsx
6. src/app/[lang]/contact/page.tsx

Lo que ya existe y no debe cambiar:
- El componente src/components/Hero.tsx lee hero.sub y hero.stats del diccionario; no lo edites. Los títulos hero.headline1 y hero.headline2 se quedan igual.
- src/components/Services.tsx pinta services.items con map, así que acepta los 4 elementos nuevos sin cambios; no lo edites.
- La home (src/app/[lang]/page.tsx) usa services.items[0] como "Especialidad Destacada"; con los textos nuevos ese primer servicio pasa a ser el de citas. No cambies esa lógica.
- La estructura de claves de ambos JSON se mantiene idéntica (mismos nombres de clave, mismos arreglos). Solo cambian valores de texto.
- Todos los colores salen de los tokens de src/app/globals.css: cero hex, rgba o color-mix nuevos.

Requisitos:

1. Hero, subtítulo (clave hero.sub).
   Español: "No solo creamos páginas web aisladas: diseñamos y construimos sistemas web a la medida de tu negocio. Desde páginas con sistema de citas y portafolios profesionales hasta aplicaciones móviles, con funciones de IA para atender mejor a tus clientes. Todo seguro, ultrarrápido y siempre disponible."
   Inglés: "We don't just build standalone websites: we design and build web systems tailored to your business. From websites with online booking and professional portfolios to mobile apps, with AI features that help you serve your clients better. Secure, lightning-fast and always available."

2. Hero, métricas (arreglo hero.stats, 4 elementos, en este orden, value y label).
   Español: "IA" con "Integrada en tu sistema"; "< 1.2s" con "Tiempo de carga"; "99.9%" con "Disponibilidad"; "< 24h" con "Respuesta a tu mensaje".
   Inglés: "AI" con "Built into your system"; "< 1.2s" con "Page load time"; "99.9%" con "Uptime"; "< 24h" con "Reply to your message".

3. Sección de servicios (clave services en ambos JSON): reemplaza title, sub y los 4 elementos de items. Conserva index "01" a "04".
   Español:
   - title: "Lo que construimos para tu negocio."
   - sub: "Páginas web con citas, portafolios profesionales, apps móviles y sistemas administrativos, con IA donde realmente aporta."
   - 01, title: "Páginas web con citas y reservas en línea". description: "Tu página web y tu agenda en un mismo lugar: tus clientes ven tus servicios, eligen día y hora disponibles y reciben confirmación y recordatorio automático por correo o WhatsApp. Se acabaron las citas dobles y los mensajes sin contestar." tags: "Agenda en línea", "Recordatorios", "WhatsApp", "Panel de admin", "Next.js".
   - 02, title: "Portafolios y sitios profesionales". description: "Para fotógrafos, consultorios, despachos y profesionales independientes: un sitio rápido y bilingüe que muestra tu trabajo, aparece en Google y convierte visitas en clientes. Lo actualizas tú desde un panel, sin tocar código." tags: "SEO", "Bilingüe", "Panel de edición", "Galerías", "Next.js".
   - 03, title: "Aplicaciones móviles". description: "Apps para iOS y Android conectadas a tu página web: tus clientes reservan, pagan o consultan desde su teléfono, y tú administras tu negocio desde el tuyo. Todo sincronizado en tiempo real." tags: "iOS", "Android", "Swift", "React Native", "Tiempo real".
   - 04, title: "Sistemas administrativos, pagos e IA". description: "Un panel para dejar atrás el Excel y los chats dispersos: clientes, cotizaciones, inventario y accesos por rol. Lo conectamos con cobros en línea, avisos automáticos por correo y WhatsApp, y funciones de IA que resumen información y responden preguntas frecuentes de tus clientes." tags: "CRM a medida", "Stripe", "Automatizaciones", "IA", "Control de roles".
   Inglés:
   - title: "What we build for your business."
   - sub: "Websites with online booking, professional portfolios, mobile apps and admin systems, with AI where it actually helps."
   - 01, title: "Websites with online booking". description: "Your website and your calendar in one place: clients see your services, pick an available day and time, and get an automatic confirmation and reminder by email or WhatsApp. No more double bookings or unanswered messages." tags: "Online booking", "Reminders", "WhatsApp", "Admin panel", "Next.js".
   - 02, title: "Portfolios and professional websites". description: "For photographers, clinics, firms and independent professionals: a fast, bilingual site that showcases your work, shows up on Google and turns visitors into clients. You update it yourself from a panel, no code needed." tags: "SEO", "Bilingual", "Content panel", "Galleries", "Next.js".
   - 03, title: "Mobile apps". description: "iOS and Android apps connected to your website: your clients book, pay or check their info from their phone, and you run your business from yours. Everything syncs in real time." tags: "iOS", "Android", "Swift", "React Native", "Real time".
   - 04, title: "Admin systems, payments and AI". description: "A panel to leave spreadsheets and scattered chats behind: clients, quotes, inventory and role-based access. We connect it to online payments, automatic email and WhatsApp notifications, and AI features that summarize information and answer your clients' frequent questions." tags: "Custom CRM", "Stripe", "Automation", "AI", "Role-based access".

4. Trabajo destacado de la home: debe mostrarse solo el proyecto fatima-resendiz.
   - En src/data/projects.ts quita la propiedad featured de todos los proyectos excepto fatima-resendiz (hoy la tienen 4 proyectos). Verificado: featured solo se lee en src/app/[lang]/page.tsx, en la constante featuredProjects.
   - En src/app/[lang]/page.tsx, la rejilla que pinta featuredProjects hoy tiene una columna en móvil y dos desde md. Con una sola tarjeta quedaría a media anchura: cambia esa rejilla para que sea de una sola columna en todos los tamaños, sin tocar el contenido de la tarjeta.

5. Página de servicios (src/app/[lang]/services/page.tsx), barra de 4 métricas del encabezado, textos escritos en el propio archivo con el patrón lang igual a es. Reemplaza las 4 (valor y etiqueta), en este orden:
   - "Sin plantillas" con "Diseño hecho para tu negocio" / en inglés "No templates" con "Designed for your business".
   - "24 / 7" con "Reservas y pagos en línea" / "24 / 7" con "Online booking & payments".
   - "IA" con "Integrada donde aporta" / "AI" con "Built in where it helps".
   - "ES / EN" con "Sitios bilingües" / "ES / EN" con "Bilingual websites".
   Como "Sin plantillas" es más largo que los valores actuales, comprueba que no se desborde en móvil (rejilla de 2 columnas); si se desborda, avisa en lugar de cambiar estilos.
   En el mismo archivo, el texto inglés del banner final que dice "Connect directly with our engineering team to discuss your project scope and cloud architecture." pasa a "Let's talk directly about your project, your business needs and how to build it."

6. Contacto: fuera la idea de "equipo de ingeniería" y de "1 a 1 con ingenieros".
   - En src/app/[lang]/contact/page.tsx, la métrica "1 a 1" / "Trato con Ingenieros" (inglés "1 on 1" / "Direct with Engineers") pasa a "Directo" con "Hablas con quien lo construye" / inglés "Direct" con "Talk to the person who builds it".
   - En el mismo archivo, la descripción de metadata pasa a "Escríbenos por WhatsApp, correo o el formulario y platica directamente con quien construirá tu proyecto." / inglés "Reach us via WhatsApp, email or the form and talk directly with the person who will build your project." El name del esquema JSON-LD pasa a "Contacto AyeApps" / "Contact AyeApps".
   - En ambos JSON, contact.under_construction_text pasa a "Para entender bien tu proyecto desde el primer día, hablas directamente con quien lo va a diseñar y construir:" / inglés "To understand your project properly from day one, you talk directly with the person who will design and build it:".
   - En src/app/[lang]/page.tsx, el texto inglés del banner de contacto "Get in direct touch with our engineering team to scope your system architecture." pasa a "Get in touch directly to talk about your project and how to build it."

Pruebas:
- Ejecuta npm run build y debe terminar sin errores.
- Ejecuta npm run lint y no debe haber errores nuevos.
- Comprueba que ambos JSON son válidos y tienen exactamente las mismas claves que antes.
- Busca en los 6 archivos las cadenas "Ingenier", "engineering team", "1 a 1", "1 on 1", "Ecosistema Integrado", "Integrated Ecosystem", "Edge" (solo en etiquetas de métricas) y "Ecosistema Unificado": no debe quedar ninguna de las que este spec reemplaza.

Criterios de aceptación:
- Home: subtítulo nuevo, las 4 métricas nuevas, "Trabajo Destacado" con una sola tarjeta (Fátima Reséndiz) a ancho completo, especialidad destacada = "Páginas web con citas y reservas en línea".
- /es/services y /en/services: los 4 servicios nuevos y las 4 métricas nuevas.
- /es/contact y /en/contact: ninguna mención a ingenieros ni a "1 a 1".
- Cero colores literales nuevos; cero archivos tocados fuera de los 6 de la lista.

Al terminar:
- Si algo no cuadra con el código (una clave que no existe, un texto que no está donde dice el spec, un test, linter o tipo que falla por algo fuera de alcance), detente y pregunta en lugar de cambiar código fuera del alcance.
- No dejes scripts auxiliares: borra cualquier script temporal que hayas creado.
- No reviertas cambios que veas en archivos fuera de tu alcance (otro agente puede estar trabajando), incluidos .codebase-memory/.

### FIN DEL PROMPT PARA GEMINI
