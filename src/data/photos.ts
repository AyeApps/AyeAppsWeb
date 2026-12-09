// Textos y datos de la landing de AyePhotos (/{lang}/photos).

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
export const supportHref = `mailto:${supportEmail}?subject=${encodeURIComponent('Soporte AyePhotos')}`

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
    title: 'AyePhotos: limpia tus fotos deslizando',
    description:
      'App gratis para iPhone: desliza a la derecha para quedarte la foto, a la izquierda para mandarla a Por borrar. Nada se borra sin tu confirmación y nada sale de tu teléfono.',
  },
  hero: {
    title: ['Desliza.', 'Quédate con lo bueno.'],
    sub: 'Limpia tu fototeca foto por foto: a la derecha se queda, a la izquierda va a Por borrar. Pruébalo aquí mismo.',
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
    atardecer: { name: 'El atardecer', date: '14 de agosto de 2025', alt: 'Atardecer naranja sobre el mar con una palmera' },
    perro: { name: 'El perro, toma 5', date: '3 de marzo de 2025', alt: 'Perro con la lengua de fuera, casi igual a las cuatro fotos anteriores' },
    recibo: { name: 'Captura de un recibo', date: '22 de enero de 2025', alt: 'Captura de pantalla de un recibo de la tiendita' },
    piso: { name: 'El piso, movido', date: '9 de junio de 2025', alt: 'Foto movida del piso y la punta de un tenis' },
    pastel: { name: 'El pastel', date: '27 de octubre de 2025', alt: 'Pastel de cumpleaños con velas encendidas' },
    coche: { name: 'Dónde dejé el coche', date: '5 de diciembre de 2025', alt: 'Coche estacionado junto a la columna B2, lugar 47' },
  } satisfies Record<ArtKey, PhotoText>,
  how: {
    title: 'Tres pasos, y el último lo decides tú.',
    steps: [
      {
        title: 'Desliza',
        text: 'Una foto a la vez, de la más nueva a la más vieja. Derecha, se queda. Izquierda, a Por borrar. Si se te fue el dedo, toca Deshacer.',
      },
      {
        title: 'Revisa Por borrar',
        text: 'Ahí esperan todas, juntas y con lo que pesan. Cambia de opinión las veces que quieras: muévelas a Se quedan o regrésalas a Revisar.',
      },
      {
        title: 'Borra, y confirma',
        text: 'Cuando estés de acuerdo, toca Borrar todas y confirma. Después ves cuánto espacio liberaste y cómo vas en Estadísticas.',
      },
    ],
  },
  safety: {
    title: 'Nada se borra sin querer.',
    sub: 'Entre un deslizamiento distraído y una foto perdida hay varias puertas de regreso.',
    stops: [
      { when: 'Deslizas a la izquierda', what: 'La foto solo cambia de lista. Sigue en tu teléfono.', back: 'Deshacer' },
      { when: 'Está en Por borrar', what: 'Puede quedarse ahí el tiempo que quieras. Nadie la toca.', back: 'Moverla a Se quedan' },
      { when: 'Tocas Borrar todas', what: 'La app te pregunta, y después te pregunta iOS.', back: 'Cancelar' },
      { when: 'Ya la borraste', what: 'Pasa a Eliminado recientemente, en Fotos, durante 30 días.', back: 'Recuperarla' },
    ],
  },
  privacy: {
    title: 'Todo se queda en tu teléfono.',
    sub: 'AyePhotos no tiene a dónde mandar tus fotos. Tus decisiones se guardan en el mismo iPhone.',
    gone: ['Cuentas', 'Servidor', 'Analítica'],
    goneStamp: 'Fuera',
    stays: 'Tus fotos',
    staysText: 'Se quedan en tu iPhone. Las ves tú y nadie más.',
    link: 'Leer la política de privacidad',
  },
  support: {
    title: '¿Una duda antes de deslizar?',
    sub: 'Las más comunes están aquí. Si la tuya no, escríbenos.',
    cta: 'Escribir a soporte',
    note: 'Si ya tienes la app, ve a Ajustes y toca Contactar soporte: el correo sale con los datos técnicos puestos y puedes revisarlos antes de enviar.',
    faqLabel: 'Preguntas frecuentes',
    faq: [
      { q: '¿Se borra algo al deslizar?', a: 'No. Deslizar a la izquierda solo manda la foto a la lista Por borrar. Se borra únicamente desde esa lista, cuando tú lo confirmas.' },
      { q: '¿Cómo recupero una foto borrada?', a: 'Abre la app Fotos, entra a Eliminado recientemente, elige la foto y toca Recuperar. Tienes 30 días.' },
      { q: '¿Por qué no veo todas mis fotos?', a: 'Probablemente le diste a la app acceso limitado. Se cambia en Ajustes del iPhone, AyePhotos, Fotos. Además, esta versión solo muestra fotos, no videos.' },
      { q: '¿Suben mis fotos a algún lado?', a: 'No. La app no tiene cuentas, servidor ni analítica. Si una foto vive en iCloud, tu iPhone la descarga de tu propia cuenta para mostrártela.' },
      { q: '¿Cómo deshago?', a: 'En Revisar, toca Deshacer para regresar el último deslizamiento. Si ya pasó tiempo, busca la foto en Se quedan o en Por borrar y muévela.' },
      { q: '¿Por qué el espacio no se libera de inmediato?', a: 'Porque las fotos borradas siguen en Eliminado recientemente hasta 30 días. Si quieres el espacio ya, vacía ese álbum en Fotos.' },
      { q: '¿Cuánto cuesta?', a: 'Nada. AyePhotos es gratis.' },
    ],
  },
  closing: {
    title: 'Hazle lugar a las fotos que vienen.',
    sub: 'AyePhotos es gratis, está en español y es para iPhone.',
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
    title: 'AyePhotos: clean up your photos by swiping',
    description:
      'Free iPhone app: swipe right to keep a photo, left to send it to the delete pile. Nothing is deleted until you confirm, and nothing leaves your phone.',
  },
  hero: {
    title: ['Swipe.', 'Keep the good ones.'],
    sub: 'Clean up your photo library one picture at a time: right to keep, left for the delete pile. Try it right here.',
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
    atardecer: { name: 'The sunset', date: 'August 14, 2025', alt: 'Orange sunset over the sea with a palm tree' },
    perro: { name: 'The dog, take 5', date: 'March 3, 2025', alt: 'Dog with its tongue out, nearly identical to the four photos before' },
    recibo: { name: 'Receipt screenshot', date: 'January 22, 2025', alt: 'Screenshot of a corner store receipt' },
    piso: { name: 'The floor, blurry', date: 'June 9, 2025', alt: 'Blurry photo of the floor and the tip of a sneaker' },
    pastel: { name: 'The cake', date: 'October 27, 2025', alt: 'Birthday cake with lit candles' },
    coche: { name: 'Where I parked', date: 'December 5, 2025', alt: 'Car parked next to pillar B2, spot 47' },
  },
  how: {
    title: 'Three steps, and you call the last one.',
    steps: [
      {
        title: 'Swipe',
        text: 'One photo at a time, newest first. Right keeps it. Left sends it to the delete pile. Slipped? Tap Undo.',
      },
      {
        title: 'Check the pile',
        text: 'They all wait there, together, with their size. Change your mind as often as you like: move them to Kept or back to Review.',
      },
      {
        title: 'Delete, and confirm',
        text: 'Once you agree, tap Delete all and confirm. Then see how much space you freed and how you’re doing in Stats.',
      },
    ],
  },
  safety: {
    title: 'Nothing gets deleted by accident.',
    sub: 'Between a careless swipe and a lost photo there are several ways back.',
    stops: [
      { when: 'You swipe left', what: 'The photo only changes lists. It’s still on your phone.', back: 'Undo' },
      { when: 'It’s in the delete pile', what: 'It can sit there as long as you like. Nobody touches it.', back: 'Move it to Kept' },
      { when: 'You tap Delete all', what: 'The app asks you, and then iOS asks you.', back: 'Cancel' },
      { when: 'You deleted it', what: 'It goes to Recently Deleted, in Photos, for 30 days.', back: 'Recover it' },
    ],
  },
  privacy: {
    title: 'It all stays on your phone.',
    sub: 'AyePhotos has nowhere to send your photos. Your choices are saved on the same iPhone.',
    gone: ['Accounts', 'Server', 'Analytics'],
    goneStamp: 'Gone',
    stays: 'Your photos',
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
      { q: 'Does swiping delete anything?', a: 'No. Swiping left only sends the photo to the delete pile. Photos are deleted from that list only, when you confirm.' },
      { q: 'How do I recover a deleted photo?', a: 'Open the Photos app, go to Recently Deleted, pick the photo and tap Recover. You have 30 days.' },
      { q: 'Why can’t I see all my photos?', a: 'You probably gave the app limited access. Change it in iPhone Settings, AyePhotos, Photos. Also, this version shows photos only, not videos.' },
      { q: 'Are my photos uploaded anywhere?', a: 'No. The app has no accounts, server or analytics. If a photo lives in iCloud, your iPhone downloads it from your own account to show it to you.' },
      { q: 'How do I undo?', a: 'In Review, tap Undo to bring back the last swipe. If it’s been a while, find the photo in Kept or in the delete pile and move it.' },
      { q: 'Why isn’t the space freed right away?', a: 'Deleted photos stay in Recently Deleted for up to 30 days. If you want the space now, empty that album in Photos.' },
      { q: 'How much does it cost?', a: 'Nothing. AyePhotos is free.' },
    ],
  },
  closing: {
    title: 'Make room for the next photos.',
    sub: 'AyePhotos is free, made for iPhone, and the app is in Spanish.',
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
