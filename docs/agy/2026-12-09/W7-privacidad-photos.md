Bloque W7 · aviso de privacidad de AyePhotos · en paralelo con W6 (landing, alcances separados).

### PROMPT PARA GEMINI — copiar desde aquí

Eres el ejecutor de este bloque en ayeappsweb (Next.js con exportación estática).

Objetivo: el aviso de privacidad de la app AyePhotos en español e inglés, en /{lang}/photos/privacy.

Alcance cerrado, solo archivos nuevos: src/app/[lang]/photos/privacy/page.tsx y src/data/photosPrivacy.ts. Sigue exactamente la estructura y el estilo de src/app/[lang]/kitchen/privacy/page.tsx y src/data/kitchenPrivacy.ts, pero el texto se escribe de cero: no reutilices nada del contenido de Kitchen, que describe cuentas y servidores que AyePhotos no tiene. El enlace de regreso va a /{lang}/photos. No toques el sitemap ni nada más.

Antes de escribir, verifica en el código de la app (../aye-photos/ios/aye-photos/aye-photos, solo lectura) que cada afirmación sea cierta, en especial Core/Photos/, Core/Decisions/, Core/Support/SupportMail.swift, Core/AppConfig.swift, Core/Remote/ y PrivacyInfo.xcprivacy. Si algo de lo siguiente no coincide con el código, escribe lo que hace el código y dímelo.

Hechos que debe cubrir, en lenguaje sencillo:
- AyeApps no recopila datos: sin cuentas, sin servidor, sin analítica, sin publicidad, sin rastreo.
- La app pide acceso a Fotos para mostrarlas y para borrar las que la persona confirme. Se puede dar acceso a todas o solo a algunas, y cambiarlo en Ajustes. Las fotos no salen del teléfono por parte de la app. Si una foto está en iCloud, el sistema de Apple la descarga desde la cuenta de la persona para mostrarla.
- En el teléfono se guardan las decisiones (identificador interno de cada foto y si se queda o va por borrar), contadores de estadísticas, el tamaño de las fotos ya calculado y las preferencias. Se borran al desinstalar la app.
- Nada se borra sin confirmación; lo borrado va a Eliminado recientemente de Fotos, que administra Apple.
- Soporte: solo si la persona elige "Contactar soporte", se abre un correo que ella puede revisar y editar antes de enviar, con versión de la app y de iOS, modelo del teléfono, idioma, tema, tamaño de texto, tipo de acceso a Fotos y cantidades de fotos. Nunca fotos ni identificadores. Se usa solo para responder.
- La app puede mostrar la ventana de calificación de Apple; esa la maneja Apple.
- Avisos: la app está preparada para consultar avisos y versiones nuevas en un servidor de AyeApps, pero hoy esa función está apagada y la app no hace esa conexión. Si se enciende, solo enviaría versión, compilación e idioma, y este aviso se actualizará antes.
- Menores: la app no recopila datos de nadie.
- Cómo borrar todo, cambios a este aviso y contacto: soporte@ayeapps.com.
Fecha de actualización: 9 de diciembre de 2026.

Verificación: npx tsc --noEmit sin errores en tus archivos (no corras npm run build: otro agente trabaja al mismo tiempo). No dejes scripts auxiliares. No reviertas cambios que veas fuera de tu alcance. No hagas commit. Termina con un resumen corto.

### FIN DEL PROMPT PARA GEMINI
