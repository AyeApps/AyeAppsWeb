# W5 — Portafolio: Fátima + AyeKitchen al frente, lo demás en "Legacy"; AyeKitchen en el footer

Bloque W5 · rama main · corre solo · pedido del usuario 2026-12-07: la landing de Kitchen no se enlaza desde ninguna parte; en Ecosistema & Proyectos solo deben quedar visibles Fátima Reséndiz y AyeKitchen, y el resto en un desplegable al final que diga "Legacy". Claude redactó los textos de AyeKitchen abajo.

### PROMPT PARA GEMINI — copiar desde aquí

Objetivo: en la web de AyeApps (Next.js App Router, export estático, carpeta src/app/[lang]), (1) agregar AyeKitchen como proyecto y como app del ecosistema en el footer, enlazando a su landing /[lang]/kitchen, y (2) en el portafolio dejar al frente solo Fátima Reséndiz y AyeKitchen, con los demás proyectos dentro de un desplegable "Legacy" al final.

Archivos permitidos (alcance cerrado):
1. src/data/projects.ts
2. src/components/ProjectsShowcase.tsx
3. src/components/Footer.tsx
4. src/data/caseStudies.ts: solo agregar la entrada nueva "ayekitchen".
5. src/app/[lang]/dictionaries/es.json y src/app/[lang]/dictionaries/en.json: solo agregar claves nuevas (portfolio.legacy_title, portfolio.legacy_sub y footer.apps.kitchen). No cambies valores existentes ni el formato del archivo: edita solo las líneas nuevas, sin reescribir el JSON completo.

Lo que ya existe y no cambia:
- La home (src/app/[lang]/page.tsx) muestra en "Trabajo Destacado" solo los proyectos con featured; hoy solo Fátima lo tiene. AyeKitchen NO lleva featured. No toques la home.
- La página del caso de estudio de Fátima (/[lang]/portfolio/fatima-resendiz) y caseStudies.ts no cambian.
- Las maquetas interactivas actuales de AyeTasks, Aye Video Downloader y AyeFinance dentro de ProjectsShowcase se conservan tal cual dentro del desplegable Legacy.
- Colores solo con los tokens de src/app/globals.css (var de surface, foreground, muted, border, accent-amber y variantes). Cero hex, rgba o color-mix nuevos.

Requisitos:

1. projects.ts:
   - Agrega a la interfaz Project dos campos opcionales: legacy (booleano) e internalPath (texto, ruta interna sin idioma, por ejemplo "/kitchen").
   - Marca con legacy true a ayetasks, aye-video-downloader y ayefinance.
   - Agrega el proyecto AyeKitchen inmediatamente después de fatima-resendiz, con: id y slug "ayekitchen"; title "AyeKitchen"; category "product"; mockupType "mobile"; year "2026"; internalPath "/kitchen"; sin liveUrl ni githubUrl; technologies: SwiftUI, Swift 6, SwiftPM, App Attest, FastAPI, MongoDB, Docker.
     - categoryLabel: es "App iOS · Local-first con respaldo en la nube"; en "iOS App · Local-first with cloud backup".
     - tagline: es "Costeo de recetas, pedidos, finanzas e inventario para reposteras que trabajan desde casa. Todo se calcula en el teléfono y funciona sin internet."; en "Recipe costing, orders, finances and inventory for home bakers. Everything is calculated on the phone and works offline."
     - description: es "App nativa de iPhone que saca el costo real de cada receta con los precios de las tiendas donde se compra: convierte tazas y cucharadas a gramos, admite subrecetas y sugiere cuánto cobrar. Lleva pedidos con anticipos, finanzas del mes, inventario con mermas y un modo compras que actualiza precios. Los datos viven en el teléfono y se respaldan solos en la nube con la cuenta Aye."; en "Native iPhone app that calculates the real cost of every recipe from the prices of the stores where ingredients are bought: it converts cups and spoons to grams, supports sub-recipes and suggests what to charge. It tracks orders with deposits, monthly finances, inventory with waste and a shopping mode that updates prices. Data lives on the phone and backs itself up to the cloud with the Aye account."
     - highlights es: "Costeo exacto en centavos con subrecetas y conversiones de cocina"; "Pedidos, anticipos, finanzas del mes e inventario con mermas"; "Local-first: funciona sin internet, con respaldo automático"; "Paquete SwiftPM con más de 160 pruebas del dominio". highlights en: "Exact cent-level costing with sub-recipes and kitchen conversions"; "Orders, deposits, monthly finances and inventory with waste"; "Local-first: works offline with automatic backup"; "SwiftPM domain package with 160+ tests".
     - role: es "Diseño de producto, iOS y backend"; en "Product design, iOS and backend".

2. ProjectsShowcase.tsx:
   - Los proyectos sin legacy (Fátima y AyeKitchen) se muestran como hoy en la rejilla principal, en el orden del arreglo.
   - Quita la fila de filtros (Todos, Clientes, Productos, iOS, macOS): con dos proyectos no tiene sentido. Quita también su estado y el filtrado; las claves filter_* del diccionario pueden quedarse sin uso.
   - Tarjeta de AyeKitchen: en el área de la maqueta usa la imagen /kitchen/phone-receta.webp (760 por 1551, un iPhone con marco ya incluido; texto alternativo "Pantalla de AyeKitchen con el costo de una receta" / "AyeKitchen screen with a recipe's cost"), centrada, de alto contenido, sin marco extra, con loading lazy. Lleva dos acciones, como la tarjeta de Fátima: "Ver caso de estudio" (el mismo enlace y texto que usa Fátima, hacia /{lang}/portfolio/ayekitchen) y el texto existente p.view_live como Link interno de Next a /{lang}{internalPath}, en la misma pestaña (sin target blank). Si el enlace al caso de estudio depende de una lista fija de slugs, agrega "ayekitchen" a esa lista.
   - Al final de la sección, después de la rejilla principal, un desplegable nativo details/summary, cerrado por defecto: el summary muestra portfolio.legacy_title como título y portfolio.legacy_sub como texto pequeño muted, con un chevron que gira al abrir (usa la variante open de Tailwind del grupo). Dentro, la misma rejilla y las mismas tarjetas (con sus maquetas actuales) para los proyectos legacy. El summary debe tener foco visible y verse como el resto de la sección (bordes y tipografía del sitio).

3. Diccionarios (solo claves nuevas):
   - portfolio.legacy_title: es "Legacy"; en "Legacy".
   - portfolio.legacy_sub: es "Proyectos anteriores y productos en pausa."; en "Earlier projects and paused products."
   - footer.apps.kitchen: name "AyeKitchen"; desc es "Costos y pedidos para reposteras"; desc en "Costs and orders for home bakers"; tag es "Repostería"; tag en "Bakery".

4. Footer.tsx: agrega AyeKitchen como PRIMERA app de ecosystemApps, con sus textos del diccionario (y los mismos respaldos por idioma que usan las demás). A diferencia de las otras, enlaza a la ruta interna /{lang}/kitchen en la misma pestaña (sin target blank ni rel), usando Link de Next o un a normal con esa ruta; las demás apps siguen igual. Ajusta el tipo Dict del footer para que acepte apps.kitchen.

5. Caso de estudio (src/data/caseStudies.ts): agrega la entrada "ayekitchen" con la interfaz CaseStudyData existente, siguiendo el tono de las otras dos entradas pero más cálido y personal en los campos Business, y técnico en los Tech. La página /[lang]/portfolio/[slug] la genera sola a partir de CASE_STUDIES. Usa SOLO estos hechos; no inventes cifras de negocio, clientes ni testimonios (deja testimonial sin definir):
   - La historia (lo que el usuario quiere contar): la novia y la mamá de Alberto emprenden juntas: hacen y venden pasteles y cupcakes desde cero, por pedido, desde casa. Llevaban todo en papel y libretas: recetas, precios de ingredientes, pedidos y anticipos. Necesitaban una forma fácil de dejar el papel, tener todo registrado y poder llevar su negocio. AyeKitchen nació para ellas.
   - El problema real: no sabían cuánto les costaba de verdad cada pastel; los precios cambian en Walmart, Costco y el mercado; las recetas están en tazas y cucharadas pero se compra por peso o pieza; los pedidos llegan por mensaje con fecha de entrega y a veces anticipo; en papel se pierden datos y las cuentas se hacen a mano.
   - La solución: app nativa de iPhone en español de México, amable y sin lenguaje técnico ("Te cuesta", "Te sugerimos cobrar"). Catálogo de ingredientes con marcas, tiendas, tamaño de paquete y precio; conversiones de taza y cucharada a gramos, mililitros o piezas; recetas con subrecetas (betún, relleno) y costos fijos (caja, gas); costo por receta, porción y pieza con precio sugerido; pedidos con estados, anticipos y pagos; finanzas del mes (cobrado, por cobrar, gastos); inventario con mermas, lista y modo compras que actualiza precios; fotos de recetas; consejos dentro de la app. Todo funciona sin internet.
   - Datos técnicos verdaderos: SwiftUI con Swift 6; lógica de dominio en un paquete SwiftPM (KitchenKit) con 169 pruebas; dinero en centavos enteros con un solo redondeo por total; local-first: los datos viven en el teléfono en un JSON con el mismo formato que el respaldo, y el servidor (FastAPI + MongoDB en Docker) solo autentica y guarda respaldos automáticos (los últimos 5, comprimidos); cuenta única Aye (SSO con JWT compartido entre las apps de AyeApps) con Sign in with Apple; App Attest para crear cuenta y entrar con correo desde el iPhone; eliminación de cuenta y de datos desde la app.
   - Métricas (solo estas, que son verdaderas): "169" pruebas automáticas del dominio; "100 %" de las funciones operan sin internet; "1 ¢" de precisión, dinero exacto en centavos; "5" respaldos automáticos guardados por cuenta.
   - year "2026"; timeline es "2 meses (octubre a diciembre de 2026)" / en "2 months (October to December 2026)"; liveUrl "https://ayeapps.com/es/kitchen"; clientName es "Repostería familiar" / en "Family bakery"; roles: diseño de producto, iOS y backend.
   - Módulos sugeridos (3 o 4): Costeo de recetas; Pedidos y finanzas; Inventario y compras; Local-first y respaldo. Capas de arquitectura: iOS (SwiftUI), dominio (KitchenKit), backend (FastAPI, MongoDB, Docker), identidad (aye-auth, Sign in with Apple, App Attest).

Pruebas:
- Ejecuta npm run build y debe terminar sin errores (el servidor de desarrollo puede estar corriendo en el puerto 3000; no lo detengas).
- Comprueba que los dos JSON siguen siendo válidos y que su diff solo agrega líneas.

Criterios de aceptación:
- /es/portfolio muestra solo Fátima y AyeKitchen arriba; al final, "Legacy" cerrado; al abrirlo aparecen AyeTasks, Aye Video Downloader y AyeFinance con sus maquetas.
- El botón de AyeKitchen lleva a /es/kitchen (y /en/kitchen en inglés), y "Ver caso de estudio" a /es/portfolio/ayekitchen, que se genera en el build y cuenta la historia.
- El footer de todas las páginas muestra AyeKitchen primero y enlaza a /{lang}/kitchen.
- La home no cambia. Cero colores literales nuevos. Cero archivos fuera de los permitidos.

Al terminar:
- Si algo no cuadra con el código, detente y pregunta en lugar de cambiar código fuera del alcance.
- No dejes scripts auxiliares: borra cualquier script temporal que hayas creado. No reescribas los JSON con un script que cambie su formato.
- No reviertas cambios que veas en archivos fuera de tu alcance, incluidos .codebase-memory/.

### FIN DEL PROMPT PARA GEMINI
