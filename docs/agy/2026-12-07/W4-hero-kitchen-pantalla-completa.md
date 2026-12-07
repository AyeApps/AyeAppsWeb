# W4 — Hero de Kitchen a pantalla completa con fondo de íconos de comida

Bloque W4 · rama main · corre solo · pedido del usuario 2026-12-07: hero a pantalla completa como la home de ayeappsweb y un fondo de íconos de comida de línea, sin relleno ni color, que se mueva como los puntos actuales pero sin reaccionar al mouse.

### PROMPT PARA GEMINI — copiar desde aquí

Objetivo: en la landing de AyeKitchen (src/app/[lang]/kitchen/page.tsx), hacer que la primera sección (el hero) ocupe toda la pantalla, como el hero de la página principal, y ponerle de fondo un patrón de íconos de comida de línea que se desplaza lento en diagonal.

Archivos permitidos (alcance cerrado):
1. src/app/[lang]/kitchen/page.tsx: solo la sección del hero (la que tiene aria-labelledby "kitchen-hero"). No cambies textos ni otras secciones.
2. Nuevo: src/components/kitchen/FoodPattern.tsx
3. src/app/globals.css: solo agregar al final una animación nueva y su clase, más su regla de movimiento reducido. No cambies nada existente.

Referencias verificadas en el código:
- Pantalla completa: src/components/Hero.tsx usa en su section las clases relative, min-h-screen, min-h-[100dvh], flex, flex-col, justify-center, overflow-hidden y un padding superior que deja espacio al Navbar fijo (pt-20 en móvil, sm:pt-24). Copia ese comportamiento en el hero de Kitchen. El contenido actual del hero (texto a la izquierda, maqueta del teléfono a la derecha en escritorio, debajo en móvil) se queda igual, centrado verticalmente y por encima del fondo (relative con z-10).
- Movimiento de referencia: src/components/InteractiveDots.tsx desplaza su rejilla de puntos en diagonal a unos 7.5 px por segundo y se detiene cuando sale de la pantalla. El fondo nuevo debe moverse en diagonal a esa misma velocidad aproximada, pero NO debe reaccionar al mouse ni al toque: sin listeners de puntero, sin repulsión ni brillo. No modifiques InteractiveDots.
- Movimiento reducido: globals.css ya tiene un bloque para prefers-reduced-motion que apaga animaciones del hero. El patrón nuevo debe quedar quieto con movimiento reducido.

Requisitos:
1. FoodPattern es un componente sin JavaScript de animación: un SVG en línea que cubre todo el hero (posición absoluta, inset 0, pointer-events none, overflow hidden, aria-hidden). Dentro, un pattern de SVG con unidades userSpaceOnUse de unos 240 por 240 px que contiene entre 8 y 10 íconos de lucide-react de comida, colocados de forma escalonada (no en cuadrícula rígida), cada uno de unos 26 a 30 px y con una rotación ligera distinta entre menos 15 y 15 grados. Íconos a usar (todos existen en la versión instalada): Cake, CakeSlice, Cookie, Croissant, Donut, Coffee, Egg, Wheat, Cherry, IceCreamCone. Los íconos de lucide se pueden poner dentro del pattern como svg anidados pasando x, y, width y height.
2. Estilo de los íconos: solo trazo, sin relleno (fill none), grosor de trazo 1.5, color con currentColor. El color sale del token foreground (text con var de foreground) y la intensidad se baja con opacidad, de modo que se vea tan sutil como los puntos actuales: empieza con 0.07 y ajusta entre 0.05 y 0.1 si hace falta. Cero hex, rgba o color-mix nuevos.
3. Movimiento: un rect que rellena con el pattern, más grande que el área visible en un periodo del pattern por cada lado, se traslada en diagonal exactamente un periodo (240 px en x y en y) y vuelve a empezar, en bucle lineal infinito, para que no se note el salto. Duración unos 32 segundos (240 px a unos 7.5 px por segundo). La animación es una keyframe nueva en globals.css (por ejemplo food-drift) con su clase, aplicada con transform para que la haga la GPU.
4. En prefers-reduced-motion: reduce, la clase nueva no anima.
5. Para que el texto se lea bien, agrega un degradado suave del color de fondo del hero (token surface) desde el lado del texto hacia el centro, o una máscara radial que atenúe los íconos detrás del título. Usa solo el token surface con transparencia mediante la palabra transparent en el degradado, sin colores literales.
6. En claro y en oscuro debe verse igual de sutil; los tokens ya cambian solos.

Pruebas:
- No ejecutes npm run build: el usuario tiene el servidor de desarrollo corriendo y lo está mirando en vivo; Claude compila al auditar.
- Ejecuta npx tsc --noEmit y no debe haber errores nuevos.

Criterios de aceptación:
- En /es/kitchen el hero ocupa toda la altura de la pantalla en escritorio, con el contenido centrado verticalmente; en móvil puede crecer más que la pantalla si el contenido no cabe.
- Al fondo del hero se ven íconos de comida de línea, muy tenues, moviéndose lento en diagonal sin saltos; el mouse no los afecta.
- Con movimiento reducido el fondo queda quieto.
- Cero colores literales nuevos, cero dependencias nuevas, cero archivos tocados fuera de los 3 de la lista.

Al terminar:
- Si algo no cuadra con el código, detente y pregunta en lugar de cambiar código fuera del alcance.
- No dejes scripts auxiliares: borra cualquier script temporal que hayas creado.
- No reviertas cambios que veas en archivos fuera de tu alcance, incluidos .codebase-memory/.

### FIN DEL PROMPT PARA GEMINI
