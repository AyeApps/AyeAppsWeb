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

export const PHOTOS_PRIVACY: Record<'es' | 'en', PrivacyDoc> = {
  es: {
    title: 'Aviso de privacidad de AyeSwipe',
    updated: 'Última actualización: 10 de diciembre de 2026',
    sections: [
      {
        heading: 'En resumen',
        blocks: [
          p(
            b('AyeApps no recopila tus datos con AyeSwipe.'),
            t(
              ' La app no tiene cuentas ni servidor que reciba tu información, no usa analítica, no muestra publicidad y no te rastrea. Lo único que puede llegarnos es el correo que tú decidas mandar a soporte.'
            )
          ),
          p(
            t(
              'AyeApps, con domicilio en Querétaro, México, es responsable de este aviso. Contacto: soporte@ayeapps.com.'
            )
          ),
        ],
      },
      {
        heading: 'Acceso a tus fotos y videos',
        blocks: [
          p(
            t(
              'La app pide acceso a Fotos para mostrarte tus fotos y videos y para borrar los que tú confirmes. Puedes darle acceso a todos o solo a algunos, y cambiarlo cuando quieras en los Ajustes de tu iPhone.'
            )
          ),
          p(
            t(
              'AyeSwipe no sube ni envía tus fotos ni tus videos a ningún lado. Si una foto o un video está guardado en iCloud, el sistema de Apple lo descarga desde tu propia cuenta para poder mostrártelo.'
            )
          ),
        ],
      },
      {
        heading: 'Qué se guarda en tu teléfono',
        blocks: [
          ul(
            [
              b('Tus decisiones:'),
              t(
                ' el identificador interno de cada foto o video que revisaste, si se queda o va por borrar, y cuándo lo decidiste.'
              ),
            ],
            [
              b('Estadísticas:'),
              t(
                ' contadores como cuántas fotos y videos has revisado, rescatado o borrado, cuánto espacio liberaste y en qué días usaste la app.'
              ),
            ],
            [
              b('Tamaño de fotos y videos:'),
              t(' lo que ocupa cada foto o video ya medido, para no volver a calcularlo.'),
            ],
            [
              b('Preferencias:'),
              t(
                ' el tema que elegiste, si los videos se reproducen automáticamente, qué guías, consejos y novedades ya viste, y datos de la propia app como la fecha en que se actualizó.'
              ),
            ]
          ),
          p(
            t(
              'AyeApps no recibe nada de esto. Se borra al desinstalar la app. Si haces copias de seguridad de tu iPhone (en iCloud o en una computadora), Apple puede incluir en ellas parte de esta información; esas copias las controlas tú.'
            )
          ),
        ],
      },
      {
        heading: 'Borrar fotos y videos',
        blocks: [
          p(
            t(
              'Nada se borra sin tu confirmación. Deslizar una foto o un video solo lo marca; se borra cuando tú lo pides y lo confirmas en el aviso de iOS. Las fotos y videos borrados van a Eliminado recientemente, en la app Fotos, que administra Apple. Desde ahí puedes recuperarlos durante el plazo que Apple da, normalmente 30 días.'
            )
          ),
        ],
      },
      {
        heading: 'Si contactas a soporte',
        blocks: [
          p(
            t(
              'Solo si eliges "Contactar soporte", se abre un correo que puedes revisar y editar antes de enviarlo. Trae estos datos para ayudarnos a entender el problema:'
            )
          ),
          ul(
            [t('Versión y compilación de la app, versión de iOS y modelo del teléfono.')],
            [t('Idioma y región, tema y tamaño de texto.')],
            [t('Tipo de acceso a Fotos (completo, limitado o ninguno).')],
            [
              t(
                'Cantidades: cuántas fotos y videos ve la app, cuántos se quedan, cuántos están por borrar y cuántos has borrado.'
              ),
            ],
            [t('La fecha y hora en que se preparó el correo.')]
          ),
          p(
            t(
              'Nunca incluye tus fotos, tus videos ni sus identificadores. Usamos ese correo y tu dirección solo para responderte.'
            )
          ),
        ],
      },
      {
        heading: 'Calificar la app',
        blocks: [
          p(
            t(
              'AyeSwipe puede mostrarte la ventana de Apple para calificar la app. Esa ventana la maneja Apple.'
            )
          ),
        ],
      },
      {
        heading: 'Avisos y versiones nuevas',
        blocks: [
          p(
            t(
              'La app está preparada para consultar avisos y versiones nuevas en un servidor de AyeApps, pero hoy esa función está apagada y la app no hace esa conexión. Si la encendemos, la app solo enviaría su versión, su compilación y el idioma, y actualizaremos este aviso antes.'
            )
          ),
        ],
      },
      {
        heading: 'Menores de edad',
        blocks: [p(t('AyeSwipe no recopila datos de nadie, tampoco de menores de edad.'))],
      },
      {
        heading: 'Cómo borrar todo',
        blocks: [
          p(
            t(
              'Desinstala la app y se borra lo que AyeSwipe guardó en tu teléfono. Tus fotos y videos no se tocan: siguen en la app Fotos. Si nos escribiste y quieres que borremos tu correo, pídelo en soporte@ayeapps.com.'
            )
          ),
        ],
      },
      {
        heading: 'Cambios a este aviso',
        blocks: [
          p(
            t(
              'Si cambia la forma en que la app trata tu información, publicaremos aquí el aviso nuevo con su fecha de actualización.'
            )
          ),
        ],
      },
    ],
  },
  en: {
    title: 'AyeSwipe Privacy Policy',
    updated: 'Last updated: December 10, 2026',
    sections: [
      {
        heading: 'In short',
        blocks: [
          p(
            b('AyeApps does not collect your data through AyeSwipe.'),
            t(
              ' The app has no accounts and no server that receives your information, it uses no analytics, shows no ads and does not track you. The only thing that can reach us is an email you choose to send to support.'
            )
          ),
          p(
            t(
              'AyeApps, based in Querétaro, Mexico, is responsible for this policy. Contact: soporte@ayeapps.com.'
            )
          ),
        ],
      },
      {
        heading: 'Access to your photos and videos',
        blocks: [
          p(
            t(
              'The app asks for access to Photos to show you your photos and videos and to delete the ones you confirm. You can give it access to all of them or only some, and change that at any time in your iPhone’s Settings.'
            )
          ),
          p(
            t(
              'AyeSwipe does not upload or send your photos or videos anywhere. If a photo or video is stored in iCloud, Apple’s system downloads it from your own account so it can be shown to you.'
            )
          ),
        ],
      },
      {
        heading: 'What is stored on your phone',
        blocks: [
          ul(
            [
              b('Your decisions:'),
              t(
                ' the internal identifier of each photo or video you reviewed, whether you are keeping it or marked it for deletion, and when you decided.'
              ),
            ],
            [
              b('Statistics:'),
              t(
                ' counters such as how many photos and videos you have reviewed, rescued or deleted, how much space you freed and on which days you used the app.'
              ),
            ],
            [
              b('Photo and video sizes:'),
              t(' how much space each measured photo or video takes, so it is not calculated again.'),
            ],
            [
              b('Preferences:'),
              t(
                ' the theme you chose, whether videos play automatically, which guides, tips and release notes you have already seen, and details about the app itself such as the date it was last updated.'
              ),
            ]
          ),
          p(
            t(
              'AyeApps receives none of this. It is deleted when you uninstall the app. If you back up your iPhone (to iCloud or to a computer), Apple may include some of this information in those backups; you control them.'
            )
          ),
        ],
      },
      {
        heading: 'Deleting photos and videos',
        blocks: [
          p(
            t(
              'Nothing is deleted without your confirmation. Swiping a photo or video only marks it; it is deleted when you ask for it and confirm in the iOS prompt. Deleted photos and videos go to Recently Deleted in the Photos app, which Apple manages. You can recover them from there for as long as Apple allows, usually 30 days.'
            )
          ),
        ],
      },
      {
        heading: 'If you contact support',
        blocks: [
          p(
            t(
              'Only if you choose "Contact support" in the app, an email opens that you can review and edit before sending. It includes this information to help us understand the problem:'
            )
          ),
          ul(
            [t('App version and build, iOS version and phone model.')],
            [t('Language and region, theme and text size.')],
            [t('Type of access to Photos (full, limited or none).')],
            [
              t(
                'Counts: how many photos and videos the app can see, how many you are keeping, how many are marked for deletion and how many you have deleted.'
              ),
            ],
            [t('The date and time the email was prepared.')]
          ),
          p(
            t(
              'It never includes your photos, your videos or their identifiers. We use that email and your address only to reply to you.'
            )
          ),
        ],
      },
      {
        heading: 'Rating the app',
        blocks: [
          p(
            t(
              'AyeSwipe may show you Apple’s prompt to rate the app. Apple handles that prompt.'
            )
          ),
        ],
      },
      {
        heading: 'Notices and new versions',
        blocks: [
          p(
            t(
              'The app is ready to check an AyeApps server for notices and new versions, but today that feature is turned off and the app does not make that connection. If we turn it on, the app would only send its version, its build and the language, and we will update this policy first.'
            )
          ),
        ],
      },
      {
        heading: 'Minors',
        blocks: [p(t('AyeSwipe does not collect data from anyone, including children.'))],
      },
      {
        heading: 'How to delete everything',
        blocks: [
          p(
            t(
              'Uninstall the app and what AyeSwipe stored on your phone is deleted. Your photos and videos are not touched: they stay in the Photos app. If you wrote to us and want us to delete your email, ask at soporte@ayeapps.com.'
            )
          ),
        ],
      },
      {
        heading: 'Changes to this policy',
        blocks: [
          p(
            t(
              'If the way the app handles your information changes, we will publish the new policy here with its update date.'
            )
          ),
        ],
      },
    ],
  },
}
