export interface PrivacyPart {
  text: string
  bold?: boolean
}

export type PrivacyBlock =
  | { type: 'p'; parts: PrivacyPart[] }
  | { type: 'ul'; items: PrivacyPart[][] }

export interface PrivacySection {
  heading: string
  blocks: PrivacyBlock[]
}

export interface PrivacyDoc {
  title: string
  updated: string
  sections: PrivacySection[]
}

const t = (text: string): PrivacyPart => ({ text })
const b = (text: string): PrivacyPart => ({ text, bold: true })
const p = (...parts: PrivacyPart[]): PrivacyBlock => ({ type: 'p', parts })
const ul = (...items: PrivacyPart[][]): PrivacyBlock => ({ type: 'ul', items })

export const KITCHEN_PRIVACY: Record<'es' | 'en', PrivacyDoc> = {
  es: {
    title: 'Aviso de privacidad de AyeKitchen',
    updated: 'Última actualización: 8 de diciembre de 2026',
    sections: [
      {
        heading: 'Quién es responsable',
        blocks: [
          p(
            t(
              'AyeApps, con domicilio en Querétaro, México, es responsable del tratamiento de tus datos en la app AyeKitchen. Contacto: contact@ayeapps.com.'
            )
          ),
        ],
      },
      {
        heading: 'Qué datos usamos',
        blocks: [
          ul(
            [
              b('Datos de tu cuenta Aye:'),
              t(
                ' correo electrónico, nombre (si lo das) y un identificador de cuenta. Si entras con Apple, recibimos solo lo que Apple comparte (puede ser un correo privado de reenvío).'
              ),
            ],
            [
              b('Lo que tú capturas en la app:'),
              t(
                ' ingredientes, marcas, tiendas y puestos (con su zona y, si tú lo pides, su ubicación en el mapa) y precios, recetas, pedidos, pagos, gastos, inventario, tus clientes (nombre y, si quieres, teléfono y notas) y fotos de referencia opcionales.'
              ),
            ],
            [
              b('Verificación del dispositivo:'),
              t(
                ' al entrar o crear una cuenta con correo, la app usa App Attest de Apple para confirmar que la solicitud viene de la app original. No identifica tu teléfono ni a ti.'
              ),
            ]
          ),
          p(
            t(
              'No usamos publicidad, no rastreamos tu actividad en otras apps o sitios y no usamos herramientas de analítica de terceros.'
            )
          ),
        ],
      },
      {
        heading: 'Para qué los usamos',
        blocks: [
          ul(
            [t('Para que puedas entrar con tu cuenta Aye.')],
            [
              t(
                'Para guardar un respaldo de tu información y que puedas recuperarla si cambias o pierdes tu teléfono.'
              ),
            ]
          ),
          p(
            t(
              'Toda tu información se guarda y se calcula en tu teléfono. El servidor solo recibe el respaldo, que se manda automáticamente cada pocos minutos mientras usas la app. Guardamos tus últimos 5 respaldos.'
            )
          ),
        ],
      },
      {
        heading: 'Con quién los compartimos',
        blocks: [
          p(
            t(
              'Con nadie para fines comerciales. Tus datos se guardan en servidores que contratamos para operar el servicio. No vendemos ni rentamos tu información.'
            )
          ),
        ],
      },
      {
        heading: 'Los datos de tus clientes',
        blocks: [
          p(
            t(
              'Si guardas datos de tus clientes (nombre, teléfono), tú eres quien los recaba y decide cómo usarlos; AyeKitchen solo los guarda por ti, en tu teléfono y en tu respaldo.'
            )
          ),
        ],
      },
      {
        heading: 'Tus derechos',
        blocks: [
          p(
            t(
              'Puedes ver y corregir tu información directamente en la app. Puedes borrarla en cualquier momento:'
            )
          ),
          ul(
            [
              b('Borrar mis datos de AyeKitchen:'),
              t(' borra tus datos de esta app y sus respaldos, y deja tu cuenta Aye.'),
            ],
            [
              b('Eliminar cuenta:'),
              t(
                ' borra tus datos de AyeKitchen, tus respaldos y tu cuenta Aye (que también usan las demás apps de AyeApps).'
              ),
            ]
          ),
          p(
            t(
              'Para cualquier otra solicitud de acceso, rectificación, cancelación u oposición, escríbenos a contact@ayeapps.com y te respondemos en un máximo de 20 días hábiles.'
            )
          ),
        ],
      },
      {
        heading: 'Cámara y fotos',
        blocks: [
          p(
            t(
              'La app pide acceso a la cámara solo cuando decides agregar una foto de referencia. Las fotos se guardan en tu teléfono y en tu respaldo.'
            )
          ),
        ],
      },
      {
        heading: 'Ubicación',
        blocks: [
          p(
            t(
              'La app pide acceso a tu ubicación solo cuando tocas "Usar mi ubicación" para marcar dónde queda una tienda o un puesto. Usa tu ubicación una vez, en ese momento: no la sigue ni la usa en segundo plano. Solo se guarda el punto en el mapa de esa tienda o puesto (latitud y longitud), en tu teléfono y en tu respaldo. No la usamos para publicidad ni la compartimos. Puedes quitar el punto de cualquier tienda o puesto cuando quieras, o negar el permiso y seguir usando la app con normalidad.'
            )
          ),
        ],
      },
      {
        heading: 'Notificaciones',
        blocks: [
          p(
            t(
              'AyeKitchen puede avisarte de cosas de tu negocio: las entregas del día, los ingredientes que te faltan para un pedido o los que están bajo el mínimo. Estos recordatorios se programan en tu teléfono con los datos que ya tienes ahí y no pasan por nuestros servidores. La app te pide permiso de notificaciones de iOS y en Ajustes eliges cuáles activar.'
            )
          ),
          p(
            t(
              'Además puedes aceptar, de forma separada, avisos de AyeApps (actualizaciones y avisos importantes) y novedades o promociones. Si los aceptas, guardamos un token de notificaciones de Apple, un identificador aleatorio de tu instalación, la versión de la app y tu idioma, solo para enviártelos. No los ligamos a tu cuenta ni a los datos de tu negocio. Las promociones solo se envían si las aceptas, y puedes apagarlas en Ajustes o en los ajustes de iOS; al apagarlas borramos el token.'
            )
          ),
        ],
      },
      {
        heading: 'Avisos dentro de la app',
        blocks: [
          p(
            t(
              'Al abrir, la app consulta un archivo público de AyeApps con la versión más reciente y los avisos vigentes. Para elegir qué mostrarte solo enviamos la versión de tu app y tu idioma. Nuestro servidor ve tu dirección IP como cualquier sitio de internet, y no la usamos para identificarte ni para rastrearte.'
            )
          ),
        ],
      },
      {
        heading: 'Menores de edad',
        blocks: [p(t('AyeKitchen no está dirigida a menores de 13 años.'))],
      },
      {
        heading: 'Cambios a este aviso',
        blocks: [
          p(
            t(
              'Si cambiamos este aviso, actualizamos la fecha de arriba y, si el cambio es importante, te avisamos dentro de la app.'
            )
          ),
        ],
      },
    ],
  },
  en: {
    title: 'AyeKitchen Privacy Policy',
    updated: 'Last updated: December 8, 2026',
    sections: [
      {
        heading: 'Who is responsible',
        blocks: [
          p(
            t(
              'AyeApps, based in Querétaro, Mexico, is responsible for the processing of your data in the AyeKitchen app. Contact: contact@ayeapps.com.'
            )
          ),
        ],
      },
      {
        heading: 'What data we use',
        blocks: [
          ul(
            [
              b('Your Aye account data:'),
              t(
                ' email address, name (if you provide it) and an account identifier. If you sign in with Apple, we receive only what Apple shares (it may be a private relay email).'
              ),
            ],
            [
              b('What you enter in the app:'),
              t(
                ' ingredients, brands, stores and stalls (with their area and, if you ask for it, their location on the map) and prices, recipes, orders, payments, expenses, inventory, your customers (name and, if you wish, phone number and notes) and optional reference photos.'
              ),
            ],
            [
              b('Device verification:'),
              t(
                ' when you sign in or create an account with email, the app uses Apple App Attest to confirm that the request comes from the original app. It does not identify your phone or you.'
              ),
            ]
          ),
          p(
            t(
              'We do not use advertising, we do not track your activity in other apps or websites, and we do not use third-party analytics tools.'
            )
          ),
        ],
      },
      {
        heading: 'What we use it for',
        blocks: [
          ul(
            [t('So you can sign in with your Aye account.')],
            [
              t(
                'To keep a backup of your information so you can recover it if you change or lose your phone.'
              ),
            ]
          ),
          p(
            t(
              'All your information is stored and calculated on your phone. The server only receives the backup, which is sent automatically every few minutes while you use the app. We keep your last 5 backups.'
            )
          ),
        ],
      },
      {
        heading: 'Who we share it with',
        blocks: [
          p(
            t(
              'With no one for commercial purposes. Your data is stored on servers we contract to operate the service. We do not sell or rent your information.'
            )
          ),
        ],
      },
      {
        heading: 'Your customers’ data',
        blocks: [
          p(
            t(
              'If you save data about your customers (name, phone number), you are the one who collects it and decides how to use it; AyeKitchen only stores it for you, on your phone and in your backup.'
            )
          ),
        ],
      },
      {
        heading: 'Your rights',
        blocks: [
          p(
            t(
              'You can view and correct your information directly in the app. You can delete it at any time:'
            )
          ),
          ul(
            [
              b('Delete my AyeKitchen data:'),
              t(
                ' deletes your data from this app and its backups, and keeps your Aye account.'
              ),
            ],
            [
              b('Delete account:'),
              t(
                ' deletes your AyeKitchen data, your backups and your Aye account (which the other AyeApps apps also use).'
              ),
            ]
          ),
          p(
            t(
              'For any other request for access, rectification, cancellation or opposition, write to us at contact@ayeapps.com and we will reply within 20 business days at most.'
            )
          ),
        ],
      },
      {
        heading: 'Camera and photos',
        blocks: [
          p(
            t(
              'The app asks for camera access only when you decide to add a reference photo. Photos are stored on your phone and in your backup.'
            )
          ),
        ],
      },
      {
        heading: 'Location',
        blocks: [
          p(
            t(
              'The app asks for access to your location only when you tap "Use my location" to mark where a store or stall is. It uses your location once, at that moment: it does not track it or use it in the background. Only the map point of that store or stall (latitude and longitude) is saved, on your phone and in your backup. We do not use it for advertising or share it. You can remove the point from any store or stall whenever you like, or deny the permission and keep using the app normally.'
            )
          ),
        ],
      },
      {
        heading: 'Notifications',
        blocks: [
          p(
            t(
              'AyeKitchen can notify you about things in your business: the day’s deliveries, ingredients you are missing for an order, or ingredients that are below your minimum. These reminders are scheduled on your phone using the data you already have there and do not go through our servers. The app asks for iOS notification permission, and in Settings you choose which ones to turn on.'
            )
          ),
          p(
            t(
              'You can also opt in, separately, to AyeApps notices (updates and important announcements) and to news or promotions. If you opt in, we store an Apple notification token, a random identifier for your installation, the app version and your language, only to send them to you. We do not link them to your account or to your business data. Promotions are only sent if you accept them, and you can turn them off in Settings or in iOS settings; when you turn them off, we delete the token.'
            )
          ),
        ],
      },
      {
        heading: 'In-app notices',
        blocks: [
          p(
            t(
              'When it opens, the app checks a public AyeApps file for the latest version and any active notices. To choose what to show you, we send only your app version and your language. Our server sees your IP address like any website does, and we do not use it to identify or track you.'
            )
          ),
        ],
      },
      {
        heading: 'Minors',
        blocks: [p(t('AyeKitchen is not directed at children under 13.'))],
      },
      {
        heading: 'Changes to this policy',
        blocks: [
          p(
            t(
              'If we change this policy, we will update the date above and, if the change is significant, we will notify you inside the app.'
            )
          ),
        ],
      },
    ],
  },
}
