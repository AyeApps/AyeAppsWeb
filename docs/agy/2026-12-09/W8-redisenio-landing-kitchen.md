Bloque W8 · rediseño de la landing de AyeKitchen (/es/kitchen y /en/kitchen) · lo ejecuta un subagente Sonnet · Claude ya dejó las capturas en public/kitchen/screens/, el marco en public/kitchen/iphone-frame.webp y el ícono en public/kitchen/icon.png.

### PROMPT PARA GEMINI — copiar desde aquí

Eres el ejecutor de este bloque en ayeappsweb (Next.js 16 con exportación estática, React 19, Tailwind 4). Antes de escribir interfaz lee /Users/alberto24dev/.claude/skills/impeccable/reference/craft-floor.md y /Users/alberto24dev/.claude/skills/apple-design/SKILL.md y aplícalos. Lee también src/app/[lang]/kitchen/page.tsx y src/data/kitchen.ts (lo que se reemplaza), y como referencia de calidad y de convenciones src/app/[lang]/photos/page.tsx y src/components/photos/ (PhoneFrame.tsx, SwipeHero.tsx, useSwipeDeck.ts, photos.module.css). Esa referencia es de acabado, no de concepto: no copies su composición ni su gesto de deslizar, y no la modifiques. Para la voz y los colores lee ../aye-kitchen/PRODUCT.md y ../aye-kitchen/DESIGN.md (solo lectura). Abre y mira las imágenes de public/kitchen/screens/ antes de diseñar.

## Qué es

AyeKitchen es una app gratis de iPhone, ya publicada en la App Store, para reposteras que venden pasteles desde casa. Voz: español de México, de tú, palabras de cocina y no de contabilidad.

## La idea que gobierna la página

Mostrar la app. Las pantallas reales, dentro de un iPhone grande y legible, son las protagonistas. Un solo iPhone acompaña al visitante: aparece en la portada y al bajar se queda fijo mientras sus pantallas cambian como en iOS; en cada parada, el detalle que importa se levanta de la pantalla y crece hasta leerse sin esfuerzo (son los mismos píxeles de la captura, recortados, nunca un dibujo ni texto reescrito).

## Alcance cerrado

Nuevos: componentes dentro de src/components/kitchen/ (incluido un kitchen.module.css).
Se reescriben: src/app/[lang]/kitchen/page.tsx y src/data/kitchen.ts.
Se borran, solo después de comprobar con búsqueda de texto que nadie más los usa: src/components/kitchen/FoodPattern.tsx, public/kitchen/phone-inicio.webp, public/kitchen/phone-receta.webp.
No toques: nada bajo src/app/[lang]/kitchen/privacy/, src/data/kitchenPrivacy.ts, nada de Photos, globals.css, Navbar, Footer, sitemap, ni las insignias de public/kitchen/badges. No agregues dependencias.

## Lo que ya existe y debe conservarse

La constante appStoreUrl exportada desde src/data/kitchen.ts con su valor actual. La función DownloadButton de la página actual (insignia oficial de Apple, negra en claro y blanca en oscuro, por idioma, sin modificarla, alto mínimo 40 px): muévela a un componente propio. Navbar y Footer reciben las mismas propiedades que hoy. generateMetadata y generateStaticParams se quedan como están, con los mismos títulos y descripciones. El ancla id "soporte" (esa dirección está en la App Store) con correo contact@ayeapps.com (enlace mailto con asunto "Soporte AyeKitchen") y WhatsApp +52 442 107 1561 (https://wa.me/524421071561). El enlace al aviso de privacidad en /{lang}/kitchen/privacy. Las preguntas frecuentes de hoy, en los dos idiomas, con su texto tal cual.

## Estilo

Letra Nunito con next/font, igual que hace la página de Photos. Colores como variables CSS en la raíz de la página, con variante bajo la clase dark global. Claro: fondo #FFFFFF para la página, texto #24201B, texto apagado #6B6259, naranja de relleno #FE9D01, tinta sobre naranja #2A1700, naranja que se lee #A35200, crema #FFF4E3, crema fuerte #FFE3B8, líneas #EEE7DF. Oscuro: fondo #17130F, superficie #221C16, texto #F5EFE8, apagado #B3A698, naranja que se lee #FFB547, crema oscura #33261A, líneas #3A3129. Nunca texto blanco sobre naranja ni texto en #FE9D01 sobre blanco. Nada de monoespaciada, mayúsculas espaciadas, antetítulos encima de los encabezados, secciones numeradas, texto con degradado, sombras duras ni cuadrículas de tarjetas iguales con icono, título y párrafo. Selección de texto y anillo de foco con colores de la paleta. Cifras tabulares donde haya números.

## El iPhone

public/kitchen/iphone-frame.webp mide 882 por 1800 (proporción 1470 a 3000). El hueco transparente de la pantalla, en proporción al marco, empieza a 5.102 % del ancho y 2.2 % del alto, y mide 89.796 % del ancho y 95.6 % del alto. La captura va detrás del marco, recortada con esquinas redondeadas (radio horizontal 14 %, vertical 6.45 %) para que no asome. El marco va encima y no intercepta el puntero. Las capturas miden 990 por 2142 y tienen la misma proporción que el hueco.

## Estructura de la página, en este orden

### 1. Portada y recorrido (un componente de cliente)

Es una sola sección: un escenario pegado (position sticky, arriba 0, alto 100svh) que contiene el campo de color y el único iPhone, y encima, desplazándose normalmente, cinco paneles de al menos 100svh cada uno: la portada y cuatro paradas (receta, pedidos, finanzas, catálogo). El escenario no intercepta el puntero. El contenedor de la sección no debe tener overflow hidden en ningún ancestro que rompa el sticky (usa overflow-x clip si hace falta).

Portada. En escritorio (1024 px o más): texto a la izquierda, iPhone grande a la derecha, entero y visible, alto alrededor de 86svh con tope 820 px, inclinado unos 4 grados. Detrás, un campo naranja #FE9D01 (en oscuro, el mismo naranja un poco más profundo, #EE9200) que ocupa casi toda la pantalla debajo del Navbar, con margen de 12 px a los lados y abajo y esquinas de 32 px. El texto de la portada va en tinta #2A1700 en ambos temas. Título muy grande (peso 900, hasta 6rem, interlineado cerca de 1, tracking -0.03em), párrafo, insignia de la App Store (usa la negra en ambos temas porque está sobre naranja; haz que el componente de la insignia acepte forzar la variante negra), una línea de precio, y un enlace "Ver la app por dentro" que baja a la primera parada (ancla id "funciones"). En móvil: texto arriba y el iPhone grande asomando desde abajo (se ve aproximadamente su 40 % superior, con ancho de unos 70vw y tope 300 px); título, párrafo corto, insignia y precio deben caber sin quedar tapados por el teléfono en una pantalla de 390 por 744 y de 360 por 740. Si hace falta, en pantallas bajas reduce la letra o desplaza más el teléfono.

El campo que se vuelve plato. Al bajar de la portada a la primera parada, el campo naranja se encoge con continuidad (usa clip-path con inset y radio) hasta ser un círculo detrás del iPhone, de diámetro cercano a 1.45 veces el ancho del teléfono, nunca mayor que la ventana; mientras se encoge, su color pasa del naranja a la crema fuerte (en oscuro, a la crema oscura) fundiendo una capa encima. Calcula el destino a partir de la posición real del teléfono y recalcúlalo al cambiar el tamaño de la ventana. Es el momento autoral de la página: que se vea fluido.

Pose del teléfono. Interpola con el mismo avance: en escritorio pasa de la pose de portada a quedar derecho, centrado en la mitad derecha, alto alrededor de 84svh con tope 800 px. En móvil sube hasta quedar arriba, debajo del Navbar, ocupando aproximadamente el 62 % del alto de la ventana, centrado.

Cambio de pantallas. La portada y la parada 1 muestran receta; la 2, inicio; la 3, finanzas; la 4, catalogo. Entre paradas, la pantalla nueva entra desde la derecha como una navegación de iOS: la nueva se desliza de 100 % a 0, la anterior se corre a -28 % y se oscurece un poco, y la nueva proyecta una sombra suave en su borde izquierdo. Ocurre en el tramo central del desplazamiento entre una parada y otra (curva suave entre 0.25 y 0.75), reversible en cualquier momento.

El detalle que se levanta. Cuando la pantalla está quieta en una parada (a menos de 0.12 de distancia está completo; a 0.38 o más, nulo; curva suave entre ambos), un recorte de la captura se despega: empieza exactamente encima de su lugar en la pantalla, píxel con píxel, y crece y se desplaza, con sombra amplia y suave que aparece al despegarse, mientras el resto de la pantalla se atenúa. El recorte se dibuja por encima del marco. Recortes, en píxeles de la captura original de 1320 por 2868 (conviértelos a porcentajes; x, y, ancho, alto):
- receta: 60, 1782, 1200, 674 (te cuesta y te sugerimos cobrar).
- inicio, primero: 60, 686, 1200, 666 (lo que sigue).
- inicio, segundo: 60, 2219, 1200, 198 (mantequilla por acabarse); se levanta un poco después que el primero y se desplaza hacia el lado contrario, sin encimarse con él.
- finanzas: 60, 824, 1200, 492 (te quedó).
- catalogo: 60, 2305, 1200, 225 (harina de trigo, dos marcas).
Radio de las esquinas del recorte: 4.7 % de su ancho, en horizontal y vertical iguales en píxeles. Ancho final: en escritorio, el menor entre 500 px y 1.4 veces el ancho del teléfono, desplazado hacia la izquierda sobresaliendo del teléfono pero sin tapar nunca la columna de texto; en móvil, el menor entre el ancho de la ventana menos 24 px y 1.38 veces el ancho del teléfono, centrado, sin salirse de la ventana ni quedar debajo de la hoja de texto. Los recortes angostos de alto (mantequilla, harina) usan el mismo ancho.

Paradas, el texto. En escritorio va en la columna izquierda, centrado verticalmente en su panel, ancho máximo 28rem: un encabezado grande, un párrafo y dos o tres frases cortas en lista, sin iconos en cajas (un punto o palomita naranja pequeño basta). En móvil el texto va en una hoja al fondo de cada panel, como una hoja de iOS: fondo sólido de la página, esquinas superiores de 28 px, sombra suave hacia arriba, alto máximo cercano a 36svh, texto compacto; en móvil puedes ocultar la tercera frase si no cabe. La primera parada lleva id "funciones" con margen de desplazamiento para el Navbar.

Cómo moverlo. Calcula un avance continuo de 0 a 4 a partir de la posición real de los paneles. Suavízalo con un resorte propio críticamente amortiguado (respuesta de unos 0.28 s) en un solo bucle de requestAnimationFrame que parte siempre del valor actual y se detiene cuando llega; escribe estilos directamente en los elementos con refs, sin volver a renderizar React en cada cuadro. Solo transform, opacity y clip-path en cada cuadro. Escucha scroll de forma pasiva y recalcula medidas al cambiar de tamaño y al cargar las fuentes. Al montar, coloca todo en el valor correcto sin animar desde cero (alguien puede recargar a media página).

Sin JavaScript y con reducir movimiento. Con prefers-reduced-motion reduce no hay escenario pegado ni transiciones ligadas al scroll: se oculta el escenario y cada panel muestra su propia figura estática (el iPhone con su pantalla y, junto o debajo, su detalle recortado ya ampliado); la portada tiene fondo naranja. Resuélvelo con CSS por media query, no solo con JavaScript, para que no haya parpadeo. Sin JavaScript la página se debe poder leer completa: si el escenario necesita JavaScript para colocarse, usa por defecto las figuras estáticas y activa el escenario con un atributo al montar.

Accesibilidad. Cada pantalla tiene texto alternativo. Las imágenes duplicadas o decorativas van ocultas a lectores de pantalla, y cada pantalla se anuncia una sola vez en cada modo. Carga prioritaria solo para la pantalla de la portada; las demás perezosas, pero ya decodificadas antes de que les toque entrar.

Debajo de la última parada, o discreto junto a ella, la nota: pantallas reales con datos de ejemplo.

### 2. Tú mides en tazas

Demostración pequeña e interactiva, tipográfica, sin tarjetas. Encabezado, párrafo, un control segmentado (radiogroup accesible con teclado) con ½, 1, 2 y 3 tazas de harina, y en grande la cuenta: "N taza(s) de harina", luego los gramos y luego lo que cuesta. Valores fijos: media taza 63 g y $2.06; una 125 g y $4.11; dos 250 g y $8.23; tres 375 g y $12.34. Empieza en dos tazas. Los números cambian con una transición breve (no animada con reducir movimiento) y el resultado se anuncia a lectores de pantalla. Debajo, la aclaración de que es un ejemplo con harina a $32.90 el kilo, y un segundo párrafo sobre recetas dentro de recetas. En escritorio la cuenta ocupa el ancho con números enormes; en 360 px cabe sin cortar nada.

### 3. Hecha para tu cocina

Dos iPhones (tu-negocio y sin-internet) inclinados y encimados parcialmente, con sombra, a un lado; al otro, el encabezado y tres afirmaciones como texto grande separadas por líneas, sin iconos en cajas: sin internet, respaldo, fotos de referencia. Los teléfonos entran con una animación ligada al scroll solo con CSS (animation-timeline view, dentro de supports y de no-preference), partiendo de un estado ya visible.

### 4. Soporte (id "soporte")

Integrado en el diseño. En escritorio dos columnas: a la izquierda, pegada al desplazarse, encabezado, texto, un botón grande naranja de WhatsApp, un botón secundario de correo, el número y el correo visibles, y la nota; a la derecha las preguntas frecuentes como details y summary con un nombre común para que se abra una a la vez, con un signo más que gira.

### 5. Cierre

Banda naranja a todo el ancho: el ícono de la app (public/kitchen/icon.png, esquinas redondeadas tipo iOS, un poco girado), el título de cierre, la insignia negra de la App Store, y los enlaces a aviso de privacidad y soporte. Texto en tinta #2A1700.

## Textos

Todo en src/data/kitchen.ts, con tipos, en es y en. Se quitan las claves que ya no se usen. No inventes funciones, cifras de usuarios ni reseñas. Usa exactamente estos.

Español:
- Portada. Título: "Cuánto te cuesta de verdad cada pastel." Párrafo: "Y cuánto cobrar para que te quede ganancia. La app para reposteras que venden desde casa, con tus pedidos y tu dinero en el mismo lugar." Precio: "Gratis para iPhone. Sin anuncios." Enlace: "Ver la app por dentro". Texto de la insignia: "Descargar en el App Store".
- Parada receta. Encabezado: "Te dice cuánto cobrar." Párrafo: "El costo sale de tu compra real: marca, tienda, precio y tamaño del paquete. Tú eliges cuánto quieres ganar." Frases: "Escribes en tazas y cucharadas; la app convierte sola." / "El betún o el relleno pueden ser recetas dentro de tu receta." / "Costo por receta, por porción y por pieza." Alternativo: "Receta de pastel de chocolate en AyeKitchen: te cuesta $257.70 y te sugerimos cobrar $566.94."
- Parada pedidos. Encabezado: "Sabes qué entregas esta semana." Párrafo: "Lo que sigue va hasta arriba: a qué hora, quién lo pidió y qué tienes que preparar." Frases: "Anotas el anticipo y lo que falta por cobrar." / "Ves cuántas tandas necesitas para cada pedido." / "Te avisa cuando algo de tu alacena se está acabando." Alternativo: "Pantalla de Inicio de AyeKitchen: tres entregas esta semana; mañana a las 2:00 pm, 48 galletas de mantequilla para Fernanda Gómez."
- Parada finanzas. Encabezado: "Ves cuánto te quedó." Párrafo: "Lo que cobraste menos lo que gastaste, mes por mes, sin libreta ni calculadora." Frases: "Lo que te deben, a la vista." / "Tus gastos del mes en un solo lugar." / "Cuánto ganas en cada pedido." Alternativo: "Finanzas de diciembre en AyeKitchen: te quedaron $822.00; cobraste $1,740.00 y gastaste $918.00."
- Parada catálogo. Encabezado: "Tus precios, marca por marca." Párrafo: "Cada ingrediente guarda las marcas y tiendas donde lo compras, y la cuenta usa tu precio más reciente." Frases: "Ves en qué tienda te sale más barato." / "Llevas lo que tienes en tu alacena." / "La lista de compras sale de tus pedidos." Alternativo: "Catálogo de AyeKitchen con ingredientes, su marca y su precio por kilo o litro."
- Nota: "Pantallas de la app con datos de ejemplo."
- Tazas. Encabezado: "Tú mides en tazas. La app hace la cuenta." Párrafo: "Compras la harina por kilo y la receta la pide por tazas. Elige cuántas lleva:" Etiqueta del control: "Tazas de harina". Singular y plural: "taza de harina", "tazas de harina"; para media: "taza de harina" precedido de ½. Antes de los gramos: "son". Antes del dinero: "te cuestan". Aclaración: "Ejemplo con harina a $32.90 el kilo y 125 g por taza." Segundo párrafo: "Y tu betún, tu relleno o tu bizcocho base pueden ser ingredientes de otra receta: los armas una vez y los usas en todas."
- Cocina. Encabezado: "Hecha para tu cocina". Afirmaciones: "Funciona sin internet." con "Todo se guarda y se calcula en tu teléfono, aunque en tu cocina no haya señal." / "Se respalda sola." con "Si cambias de teléfono, entras con tu cuenta Aye y recuperas recetas, pedidos y precios." / "Guarda fotos." con "Cómo quedó el pastel o cuál es el empaque de la marca que sí te funciona." Alternativos: "Primera pantalla de AyeKitchen: preguntas sobre el nombre de tu negocio y cuánto quieres ganar." y "Bienvenida de AyeKitchen: todo vive en tu teléfono."
- Soporte y preguntas: los de hoy (support y faq), agregando en support una etiqueta para el botón de WhatsApp, "Mándanos un WhatsApp", y para el de correo, "Escríbenos por correo".
- Cierre: "Haz tus cuentas en minutos, no en una libreta." Enlaces "Aviso de privacidad" y "Soporte".

Inglés (mismo sentido y tono):
- Hero: "What each cake really costs you." / "And what to charge so you make a profit. The app for home bakers who sell from their kitchen, with your orders and your money in the same place." / "Free for iPhone. No ads." / "See inside the app" / "Download on the App Store".
- Recipe: "It tells you what to charge." / "The cost comes from what you actually buy: brand, store, price and package size. You choose how much you want to earn." / "Write in cups and spoonfuls; the app converts on its own." / "Frosting or filling can be recipes inside your recipe." / "Cost per recipe, per serving and per piece."
- Orders: "You know what you deliver this week." / "What's next sits on top: what time, who ordered it and what you need to make." / "Log the deposit and what is still owed." / "See how many batches each order takes." / "It warns you when something in your pantry is running low."
- Money: "You see what you kept." / "What you collected minus what you spent, month by month, no notebook or calculator." / "What you are owed, in plain sight." / "Your expenses for the month in one place." / "How much you earn on each order."
- Catalog: "Your prices, brand by brand." / "Every ingredient keeps the brands and stores where you buy it, and the math uses your latest price." / "See which store is cheapest." / "Keep track of what is in your pantry." / "Your shopping list comes from your orders."
- Note: "App screens in Spanish, with sample data."
- Cups: "You measure in cups. The app does the math." / "You buy flour by the kilo and the recipe asks for cups. Pick how many it takes:" / "Cups of flour" / "cup of flour", "cups of flour" / "that's" / "and costs you" / "Example with flour at $32.90 a kilo and 125 g per cup." / "And your frosting, filling or base sponge can be ingredients of another recipe: build them once, use them everywhere."
- Kitchen: "Made for your kitchen" / "Works offline." "Everything is saved and calculated on your phone, even with no signal in your kitchen." / "Backs itself up." "Switch phones, sign in with your Aye account and get your recipes, orders and prices back." / "Keeps photos." "How the cake turned out, or the packaging of the brand that works for you."
- Support buttons: "Message us on WhatsApp", "Email us". Closing: "Do your math in minutes, not in a notebook." Alt texts translated.

## Verificación

npm run build debe terminar bien. Revisa en el código que no haya desplazamiento horizontal posible a 360 px. Puedes levantar un servidor temporal para mirar la página, pero deténlo al terminar.

## Criterios de aceptación

1. En /es/kitchen y /en/kitchen, en la primera vista se entiende qué es la app y se ve el iPhone grande.
2. Al bajar, el mismo teléfono cambia entre las cuatro pantallas con transición ligada al scroll, reversible, y en cada parada el detalle se levanta y se lee.
3. Funciona en 360, 390, 768, 1280 y 1440 px de ancho, sin desplazamiento horizontal y sin texto tapado por el teléfono ni por los recortes.
4. Claro, oscuro y reducir movimiento se ven completos.
5. El ancla soporte, los contactos, la insignia y el enlace de privacidad funcionan.

Si algo choca con el alcance, detente y pregunta en tu respuesta final en lugar de cambiar código fuera de alcance. No dejes scripts auxiliares ni capturas dentro del repo. No reviertas cambios que veas fuera de tu alcance. No hagas commit. Termina con un resumen corto: archivos tocados y lo que no pudiste verificar.

### FIN DEL PROMPT PARA GEMINI
