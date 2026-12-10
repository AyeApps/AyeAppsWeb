// Textos y datos de la landing de AyeSwipe, antes AyePhotos (/{lang}/swipe).

/** Cuando la app esté publicada, pon aquí su dirección y el botón enlazará ahí. */
export const appStoreUrl: string | null = null

export type ScreenKey = 'revisar' | 'porBorrar' | 'liberado' | 'estadisticas'

/**
 * Capturas reales (1320 x 2868) en public/photos/screens/, p. ej. '/photos/screens/revisar.webp'.
 * Mientras una ruta esté vacía, la página dibuja esa pantalla con HTML y CSS.
 */
export const screens: Record<ScreenKey, string> = {
  revisar: '/photos/screens/revisar.webp',
  porBorrar: '/photos/screens/porBorrar.webp',
  liberado: '/photos/screens/liberado.webp',
  estadisticas: '/photos/screens/estadisticas.webp',
}

export const supportEmail = 'soporte@ayeapps.com'
export const supportHref = `mailto:${supportEmail}?subject=${encodeURIComponent('Soporte AyeSwipe')}`

export type ArtKey = 'atardecer' | 'perro' | 'recibo' | 'piso' | 'pastel' | 'coche'

/** Las fotos de ejemplo de la pila, en orden. Los tamaños son inventados a propósito para la demostración. */
export const demoPhotos: { art: ArtKey; mb: number }[] = [
  { art: 'atardecer', mb: 3.2 },
  { art: 'perro', mb: 4.1 },
  { art: 'recibo', mb: 0.6 },
  { art: 'piso', mb: 2.8 },
  { art: 'pastel', mb: 3.5 },
  { art: 'coche', mb: 2.4 },
]

type PhotoText = { name: string; date: string; alt: string }

const es = {
  meta: {
    title: 'AyeSwipe: limpia tus fotos y videos deslizando',
    description:
      'App gratis para iPhone: desliza a la derecha para quedarte una foto o un video, a la izquierda para mandarlo a Por borrar. Nada se borra sin tu confirmación y nada sale de tu teléfono.',
  },
  hero: {
    title: ['Desliza.', 'Quédate con lo bueno.'],
    sub: 'Limpia tus fotos y videos uno por uno: a la derecha se queda, a la izquierda va a Por borrar. Pruébalo aquí mismo.',
    price: 'Gratis para iPhone',
    how: 'Cómo funciona',
  },
  deck: {
    label: 'Demostración: decide qué fotos de ejemplo se quedan',
    hint: 'Arrastra la foto.',
    hintKeys: 'También con las flechas del teclado.',
    keep: 'Se queda',
    drop: 'Por borrar',
    keepList: 'Se quedan',
    undo: 'Deshacer',
    screenTitle: 'Revisar',
    pending: 'Pendientes',
    freed: 'Liberarías',
    example: 'Fotos y cifras de ejemplo.',
    announceKeep: 'se queda',
    announceDrop: 'va a Por borrar',
    announceUndo: 'Deshecho. Vuelve a la pila:',
    announceLeft: 'Quedan',
    announceEnd: 'Ya revisaste todas.',
    announceRestart: 'La pila empieza de nuevo.',
    endTitle: 'Carrete revisado.',
    endAllKept: 'Te quedaste con todo. Hasta con la foto del piso.',
    endNoneKept: 'Todo a Por borrar. Sin piedad (pero con 30 días para arrepentirte).',
    endMixed: 'Y nada se ha borrado todavía: eso lo confirmas tú.',
    restart: 'Empezar de nuevo',
  },
  photos: {
    atardecer: { name: 'El atardecer', date: '14 de agosto de 2025', alt: 'Atardecer con nubes rosas sobre el mar' },
    perro: { name: 'El perro, toma 5', date: '3 de marzo de 2025', alt: 'Cachorro blanco y esponjoso mirando a la cámara' },
    recibo: { name: 'Un recibo', date: '22 de enero de 2025', alt: 'Recibo de la tiendita sobre una mesa' },
    piso: { name: 'El piso, movido', date: '9 de junio de 2025', alt: 'Foto movida de unos zapatos sobre un piso de cuadros' },
    pastel: { name: 'El pastel', date: '27 de octubre de 2025', alt: 'Rebanada de pastel de colores con una vela' },
    coche: { name: 'Dónde dejé el coche', date: '5 de diciembre de 2025', alt: 'Estacionamiento con varios coches' },
  } satisfies Record<ArtKey, PhotoText>,
  how: {
    title: 'Tres pasos, y el último lo decides tú.',
    steps: [
      {
        title: 'Desliza',
        text: 'Una foto o un video a la vez, de lo más nuevo a lo más viejo. Derecha, se queda. Izquierda, a Por borrar. Los videos se reproducen en la tarjeta. Si se te fue el dedo, toca Deshacer.',
      },
      {
        title: 'Revisa Por borrar',
        text: 'Ahí esperan tus fotos y videos, juntos y con lo que pesan. Cambia de opinión las veces que quieras: muévelos a Se quedan o regrésalos a Revisar.',
      },
      {
        title: 'Borra, y confirma',
        text: 'Cuando estés de acuerdo, toca Borrar todas y confirma. Después ves cuánto espacio liberaste y cómo vas en Estadísticas.',
      },
    ],
  },
  safety: {
    title: 'Nada se borra sin querer.',
    sub: 'Entre un deslizamiento distraído y un recuerdo perdido hay varias puertas de regreso.',
    stops: [
      { when: 'Deslizas a la izquierda', what: 'La foto o el video solo cambia de lista. Sigue en tu teléfono.', back: 'Deshacer' },
      { when: 'Está en Por borrar', what: 'Puede quedarse ahí el tiempo que quieras. Nadie lo toca.', back: 'Moverlo a Se quedan' },
      { when: 'Tocas Borrar todas', what: 'La app te pregunta, y después te pregunta iOS.', back: 'Cancelar' },
      { when: 'Ya lo borraste', what: 'Pasa a Eliminado recientemente, en Fotos, durante 30 días.', back: 'Recuperarlo' },
    ],
  },
  privacy: {
    title: 'Todo se queda en tu teléfono.',
    sub: 'AyeSwipe no tiene a dónde mandar tus fotos ni tus videos. Tus decisiones se guardan en el mismo iPhone.',
    gone: ['Cuentas', 'Servidor', 'Analítica'],
    goneStamp: 'Fuera',
    stays: 'Tus fotos y videos',
    staysText: 'Se quedan en tu iPhone. Los ves tú y nadie más.',
    link: 'Leer la política de privacidad',
  },
  support: {
    title: '¿Una duda antes de deslizar?',
    sub: 'Las más comunes están aquí. Si la tuya no, escríbenos.',
    cta: 'Escribir a soporte',
    note: 'Si ya tienes la app, ve a Ajustes y toca Contactar soporte: el correo sale con los datos técnicos puestos y puedes revisarlos antes de enviar.',
    faqLabel: 'Preguntas frecuentes',
    faq: [
      { q: '¿Se borra algo al deslizar?', a: 'No. Deslizar a la izquierda solo manda la foto o el video a la lista Por borrar. Se borra únicamente desde esa lista, cuando tú lo confirmas.' },
      { q: '¿Cómo recupero una foto o un video borrado?', a: 'Abre la app Fotos, entra a Eliminado recientemente, elige la foto o el video y toca Recuperar. Tienes 30 días.' },
      { q: '¿Por qué no veo todas mis fotos y videos?', a: 'Probablemente le diste a la app acceso limitado. Se cambia en Ajustes del iPhone, AyeSwipe, Fotos.' },
      { q: '¿Cómo se ven los videos?', a: 'Se reproducen en la misma tarjeta y empiezan sin sonido. Si prefieres que no arranquen solos, apaga la reproducción automática en Ajustes, dentro de la app.' },
      { q: '¿Suben mis fotos o videos a algún lado?', a: 'No. La app no tiene cuentas, servidor ni analítica. Si una foto o un video vive en iCloud, tu iPhone lo descarga de tu propia cuenta para mostrártelo.' },
      { q: '¿Cómo deshago?', a: 'En Revisar, toca Deshacer para regresar el último deslizamiento. Si ya pasó tiempo, búscalo en Se quedan o en Por borrar y muévelo.' },
      { q: '¿Por qué el espacio no se libera de inmediato?', a: 'Porque las fotos y videos borrados siguen en Eliminado recientemente hasta 30 días. Si quieres el espacio ya, vacía ese álbum en Fotos.' },
      { q: '¿Cuánto cuesta?', a: 'Nada. AyeSwipe es gratis.' },
    ],
  },
  closing: {
    title: 'Hazle lugar a los recuerdos que vienen.',
    sub: 'AyeSwipe es gratis, está en español e inglés y es para iPhone.',
    soon: 'Próximamente en la App Store',
    download: 'Descargar en el App Store',
    privacy: 'Política de privacidad',
    support: 'Soporte',
  },
  screens: {
    alts: {
      revisar: 'Pantalla Revisar: una foto a medio deslizar hacia la derecha con el sello Se queda.',
      porBorrar: 'Pantalla Por borrar: 15 fotos, lo que pesan y el botón Borrar todas.',
      liberado: 'Aviso después de borrar: espacio liberado 1.24 GB, 148 fotos borradas.',
      estadisticas: 'Pantalla Estadísticas: espacio liberado, espacio del teléfono y fotos revisadas.',
    },
    tabs: ['Revisar', 'Se quedan', 'Por borrar', 'Estadísticas'],
    revisar: 'Revisar',
    undo: 'Deshacer',
    pending: 'Pendientes: 1,284',
    porBorrar: 'Por borrar',
    photosCount: '4 fotos',
    deleteAll: 'Borrar todas',
    deleteNote: 'Las fotos pasan a Eliminado recientemente, en Fotos, y se pueden recuperar durante 30 días.',
    freedTitle: 'Espacio liberado:',
    freedCount: '4 fotos borradas.',
    done: 'Listo',
    stats: 'Estadísticas',
    freed: 'Espacio liberado',
    equivalence: 'Equivale a 5 minutos de video en 4K',
    phone: 'El teléfono',
    used: 'Usado 96 GB',
    free: 'Libre 32 GB',
    rows: [
      ['Fotos eliminadas', '412'],
      ['Fotos que se quedan', '873'],
      ['Rescatadas', '19'],
      ['Racha', '4 días'],
    ],
  },
}

type Copy = typeof es

const en: Copy = {
  meta: {
    title: 'AyeSwipe: clean up your photos and videos by swiping',
    description:
      'Free iPhone app: swipe right to keep a photo or video, left to send it to the delete pile. Nothing is deleted until you confirm, and nothing leaves your phone.',
  },
  hero: {
    title: ['Swipe.', 'Keep the good ones.'],
    sub: 'Clean up your photos and videos one at a time: right to keep, left for the delete pile. Try it right here.',
    price: 'Free for iPhone',
    how: 'How it works',
  },
  deck: {
    label: 'Demo: decide which sample photos you keep',
    hint: 'Drag the photo.',
    hintKeys: 'Arrow keys work too.',
    keep: 'Keep',
    drop: 'To delete',
    keepList: 'Kept',
    undo: 'Undo',
    screenTitle: 'Review',
    pending: 'Left',
    freed: 'You’d free',
    example: 'Sample photos and figures.',
    announceKeep: 'kept',
    announceDrop: 'sent to the delete pile',
    announceUndo: 'Undone. Back on the stack:',
    announceLeft: 'Left',
    announceEnd: 'You reviewed them all.',
    announceRestart: 'The stack starts over.',
    endTitle: 'All reviewed.',
    endAllKept: 'You kept everything. Even the floor picture.',
    endNoneKept: 'All of it in the delete pile. Ruthless (with 30 days to regret it).',
    endMixed: 'And nothing has been deleted yet: you confirm that.',
    restart: 'Start over',
  },
  photos: {
    atardecer: { name: 'The sunset', date: 'August 14, 2025', alt: 'Sunset with pink clouds over the sea' },
    perro: { name: 'The dog, take 5', date: 'March 3, 2025', alt: 'Fluffy white puppy looking at the camera' },
    recibo: { name: 'A receipt', date: 'January 22, 2025', alt: 'Corner store receipt on a table' },
    piso: { name: 'The floor, blurry', date: 'June 9, 2025', alt: 'Blurry photo of shoes on a checkered floor' },
    pastel: { name: 'The cake', date: 'October 27, 2025', alt: 'Slice of rainbow cake with a candle' },
    coche: { name: 'Where I parked', date: 'December 5, 2025', alt: 'Parking garage with a few cars' },
  },
  how: {
    title: 'Three steps, and you call the last one.',
    steps: [
      {
        title: 'Swipe',
        text: 'One photo or video at a time, newest first. Right keeps it. Left sends it to the delete pile. Videos play right on the card. Slipped? Tap Undo.',
      },
      {
        title: 'Check the pile',
        text: 'Your photos and videos all wait there, together, with their size. Change your mind as often as you like: move them to Kept or back to Review.',
      },
      {
        title: 'Delete, and confirm',
        text: 'Once you agree, tap Delete all and confirm. Then see how much space you freed and how you’re doing in Stats.',
      },
    ],
  },
  safety: {
    title: 'Nothing gets deleted by accident.',
    sub: 'Between a careless swipe and a lost memory there are several ways back.',
    stops: [
      { when: 'You swipe left', what: 'The photo or video only changes lists. It’s still on your phone.', back: 'Undo' },
      { when: 'It’s in the delete pile', what: 'It can sit there as long as you like. Nobody touches it.', back: 'Move it to Kept' },
      { when: 'You tap Delete all', what: 'The app asks you, and then iOS asks you.', back: 'Cancel' },
      { when: 'You deleted it', what: 'It goes to Recently Deleted, in Photos, for 30 days.', back: 'Recover it' },
    ],
  },
  privacy: {
    title: 'It all stays on your phone.',
    sub: 'AyeSwipe has nowhere to send your photos or videos. Your choices are saved on the same iPhone.',
    gone: ['Accounts', 'Server', 'Analytics'],
    goneStamp: 'Gone',
    stays: 'Your photos and videos',
    staysText: 'They stay on your iPhone. You see them, nobody else.',
    link: 'Read the privacy policy',
  },
  support: {
    title: 'A question before you swipe?',
    sub: 'The common ones are here. If yours isn’t, write to us.',
    cta: 'Email support',
    note: 'If you already have the app, go to Settings and tap Contact support: the email comes with the technical details filled in, and you can check them before sending.',
    faqLabel: 'Frequently asked questions',
    faq: [
      { q: 'Does swiping delete anything?', a: 'No. Swiping left only sends the photo or video to the delete pile. Things are deleted from that list only, when you confirm.' },
      { q: 'How do I recover a deleted photo or video?', a: 'Open the Photos app, go to Recently Deleted, pick the photo or video and tap Recover. You have 30 days.' },
      { q: 'Why can’t I see all my photos and videos?', a: 'You probably gave the app limited access. Change it in iPhone Settings, AyeSwipe, Photos.' },
      { q: 'How do videos work?', a: 'They play right on the card and start with the sound off. If you’d rather they didn’t start on their own, turn off autoplay in the app’s Settings.' },
      { q: 'Are my photos or videos uploaded anywhere?', a: 'No. The app has no accounts, server or analytics. If a photo or video lives in iCloud, your iPhone downloads it from your own account to show it to you.' },
      { q: 'How do I undo?', a: 'In Review, tap Undo to bring back the last swipe. If it’s been a while, find it in Kept or in the delete pile and move it.' },
      { q: 'Why isn’t the space freed right away?', a: 'Deleted photos and videos stay in Recently Deleted for up to 30 days. If you want the space now, empty that album in Photos.' },
      { q: 'How much does it cost?', a: 'Nothing. AyeSwipe is free.' },
    ],
  },
  closing: {
    title: 'Make room for the next memories.',
    sub: 'AyeSwipe is free, made for iPhone, and available in English and Spanish.',
    soon: 'Coming soon to the App Store',
    download: 'Download on the App Store',
    privacy: 'Privacy policy',
    support: 'Support',
  },
  screens: {
    alts: {
      revisar: 'Review screen: a photo halfway through a swipe to the right, stamped Keep.',
      porBorrar: 'Delete pile screen: 15 photos, their size and the Delete all button.',
      liberado: 'After deleting: 1.24 GB freed, 148 photos deleted.',
      estadisticas: 'Stats screen: space freed, phone storage and photos reviewed.',
    },
    tabs: ['Review', 'Kept', 'To delete', 'Stats'],
    revisar: 'Review',
    undo: 'Undo',
    pending: 'Left: 1,284',
    porBorrar: 'To delete',
    photosCount: '4 photos',
    deleteAll: 'Delete all',
    deleteNote: 'Photos go to Recently Deleted, in Photos, and can be recovered for 30 days.',
    freedTitle: 'Space freed:',
    freedCount: '4 photos deleted.',
    done: 'Done',
    stats: 'Stats',
    freed: 'Space freed',
    equivalence: 'That’s 5 minutes of 4K video',
    phone: 'Your phone',
    used: 'Used 96 GB',
    free: 'Free 32 GB',
    rows: [
      ['Photos deleted', '412'],
      ['Photos kept', '873'],
      ['Rescued', '19'],
      ['Streak', '4 days'],
    ],
  },
}

export const photos = { es, en }
export type PhotosCopy = Copy
