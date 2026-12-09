// Ficha aprobada en el App Store de México (2026-12-08).
export const appStoreUrl = 'https://apps.apple.com/mx/app/ayekitchen-costos-y-pedidos/id6828682144'

export type KitchenStopId = 'recipe' | 'orders' | 'money' | 'catalog'

export interface KitchenStop {
  title: string
  text: string
  points: string[]
  alt: string
}

export interface KitchenCopy {
  meta: { title: string; description: string }
  hero: {
    title: string
    sub: string
    price: string
    tourLink: string
    ctaDownload: string
  }
  stops: Record<KitchenStopId, KitchenStop>
  note: string
  cups: {
    title: string
    text: string
    control: string
    one: string
    many: string
    grams: string
    cost: string
    example: string
    nested: string
  }
  home: {
    title: string
    claims: { title: string; text: string }[]
    altBusiness: string
    altOffline: string
  }
  faq: {
    title: string
    items: { q: string; a: string }[]
  }
  support: { title: string; text: string; emailLabel: string; whatsappLabel: string; note: string }
  closing: { title: string; privacy: string; support: string }
}

export const kitchen: Record<'es' | 'en', KitchenCopy> = {
  es: {
    meta: {
      title: 'AyeKitchen — Costos y pedidos para reposteras',
      description:
        'Saca el costo real de tus recetas con los precios de tus tiendas, descubre cuánto cobrar y lleva tus pedidos en un solo lugar. App gratis para iPhone.',
    },
    hero: {
      title: 'Cuánto te cuesta de verdad cada pastel.',
      sub: 'Y cuánto cobrar para que te quede ganancia. La app para reposteras que venden desde casa, con tus pedidos y tu dinero en el mismo lugar.',
      price: 'Gratis para iPhone. Sin anuncios.',
      tourLink: 'Ver la app por dentro',
      ctaDownload: 'Descargar en el App Store',
    },
    stops: {
      recipe: {
        title: 'Te dice cuánto cobrar.',
        text: 'El costo sale de tu compra real: marca, tienda, precio y tamaño del paquete. Tú eliges cuánto quieres ganar.',
        points: [
          'Escribes en tazas y cucharadas; la app convierte sola.',
          'El betún o el relleno pueden ser recetas dentro de tu receta.',
          'Costo por receta, por porción y por pieza.',
        ],
        alt: 'Receta de pastel de chocolate en AyeKitchen: te cuesta $257.70 y te sugerimos cobrar $566.94.',
      },
      orders: {
        title: 'Sabes qué entregas esta semana.',
        text: 'Lo que sigue va hasta arriba: a qué hora, quién lo pidió y qué tienes que preparar.',
        points: [
          'Anotas el anticipo y lo que falta por cobrar.',
          'Ves cuántas tandas necesitas para cada pedido.',
          'Te avisa cuando algo de tu alacena se está acabando.',
        ],
        alt: 'Pantalla de Inicio de AyeKitchen: tres entregas esta semana; mañana a las 2:00 pm, 48 galletas de mantequilla para Fernanda Gómez.',
      },
      money: {
        title: 'Ves cuánto te quedó.',
        text: 'Lo que cobraste menos lo que gastaste, mes por mes, sin libreta ni calculadora.',
        points: ['Lo que te deben, a la vista.', 'Tus gastos del mes en un solo lugar.', 'Cuánto ganas en cada pedido.'],
        alt: 'Finanzas de diciembre en AyeKitchen: te quedaron $822.00; cobraste $1,740.00 y gastaste $918.00.',
      },
      catalog: {
        title: 'Tus precios, marca por marca.',
        text: 'Cada ingrediente guarda las marcas y tiendas donde lo compras, y la cuenta usa tu precio más reciente.',
        points: [
          'Ves en qué tienda te sale más barato.',
          'Llevas lo que tienes en tu alacena.',
          'La lista de compras sale de tus pedidos.',
        ],
        alt: 'Catálogo de AyeKitchen con ingredientes, su marca y su precio por kilo o litro.',
      },
    },
    note: 'Pantallas de la app con datos de ejemplo.',
    cups: {
      title: 'Tú mides en tazas. La app hace la cuenta.',
      text: 'Compras la harina por kilo y la receta la pide por tazas. Elige cuántas lleva:',
      control: 'Tazas de harina',
      one: 'taza de harina',
      many: 'tazas de harina',
      grams: 'son',
      cost: 'te cuestan',
      example: 'Ejemplo con harina a $32.90 el kilo y 125 g por taza.',
      nested: 'Y tu betún, tu relleno o tu bizcocho base pueden ser ingredientes de otra receta: los armas una vez y los usas en todas.',
    },
    home: {
      title: 'Hecha para tu cocina',
      claims: [
        { title: 'Funciona sin internet.', text: 'Todo se guarda y se calcula en tu teléfono, aunque en tu cocina no haya señal.' },
        { title: 'Se respalda sola.', text: 'Si cambias de teléfono, entras con tu cuenta Aye y recuperas recetas, pedidos y precios.' },
        { title: 'Guarda fotos.', text: 'Cómo quedó el pastel o cuál es el empaque de la marca que sí te funciona.' },
      ],
      altBusiness: 'Primera pantalla de AyeKitchen: preguntas sobre el nombre de tu negocio y cuánto quieres ganar.',
      altOffline: 'Bienvenida de AyeKitchen: todo vive en tu teléfono.',
    },
    faq: {
      title: 'Preguntas frecuentes',
      items: [
        { q: '¿Cuánto cuesta?', a: 'AyeKitchen es gratis. Puedes usar el costeo de recetas, los pedidos, las finanzas y el inventario sin pagar nada. No tiene anuncios y no te pedimos tarjeta.' },
        {
          q: '¿Necesito internet?',
          a: 'Solo para entrar la primera vez con tu cuenta de Apple o tu correo. Después puedes costear recetas, anotar pedidos y llevar tu inventario sin conexión, aunque en tu cocina no haya señal. Cuando vuelve el internet, la app manda tu respaldo sola.',
        },
        {
          q: '¿Dónde se guarda mi información?',
          a: 'Todo se guarda y se calcula en tu teléfono, por eso la app es rápida. Mientras la usas, se manda un respaldo automático a tu cuenta Aye cada pocos minutos: si cambias o pierdes tu teléfono, entras con la misma cuenta y recuperas tus recetas, pedidos y precios. No vendemos ni compartimos tu información.',
        },
        { q: '¿Funciona en Android?', a: 'Por ahora AyeKitchen solo está para iPhone. Si te interesa una versión para Android, escríbenos: saber cuántas personas la quieren nos ayuda a decidir cuándo hacerla.' },
        {
          q: '¿Cómo borro mis datos o mi cuenta?',
          a: 'En la app, toca el ícono de tu cuenta en Inicio. Tienes dos opciones: «Borrar mis datos de AyeKitchen» borra tus recetas, pedidos y respaldos, pero conserva tu cuenta Aye; «Eliminar mi cuenta Aye» borra todo, incluida la cuenta que usas en las demás apps de AyeApps. Las dos son definitivas.',
        },
      ],
    },
    support: {
      title: '¿Necesitas ayuda?',
      text: 'Si algo no funciona como esperas, tienes una duda o se te ocurre una idea para la app, escríbenos. Te contesta directamente quien hace AyeKitchen, en menos de 24 horas.',
      emailLabel: 'Escríbenos por correo',
      whatsappLabel: 'Mándanos un WhatsApp',
      note: 'Si es un problema, cuéntanos qué estabas haciendo cuando pasó y, si puedes, manda una captura de pantalla. Así lo resolvemos más rápido.',
    },
    closing: {
      title: 'Haz tus cuentas en minutos, no en una libreta.',
      privacy: 'Aviso de privacidad',
      support: 'Soporte',
    },
  },
  en: {
    meta: {
      title: 'AyeKitchen — Costs and orders for home bakers',
      description:
        'Get the real cost of your recipes with your own store prices, find out what to charge, and keep your orders in one place. Free iPhone app.',
    },
    hero: {
      title: 'What each cake really costs you.',
      sub: 'And what to charge so you make a profit. The app for home bakers who sell from their kitchen, with your orders and your money in the same place.',
      price: 'Free for iPhone. No ads.',
      tourLink: 'See inside the app',
      ctaDownload: 'Download on the App Store',
    },
    stops: {
      recipe: {
        title: 'It tells you what to charge.',
        text: 'The cost comes from what you actually buy: brand, store, price and package size. You choose how much you want to earn.',
        points: [
          'Write in cups and spoonfuls; the app converts on its own.',
          'Frosting or filling can be recipes inside your recipe.',
          'Cost per recipe, per serving and per piece.',
        ],
        alt: 'Chocolate cake recipe in AyeKitchen: it costs you $257.70 and we suggest charging $566.94.',
      },
      orders: {
        title: 'You know what you deliver this week.',
        text: 'What’s next sits on top: what time, who ordered it and what you need to make.',
        points: [
          'Log the deposit and what is still owed.',
          'See how many batches each order takes.',
          'It warns you when something in your pantry is running low.',
        ],
        alt: 'AyeKitchen Home screen: three deliveries this week; tomorrow at 2:00 pm, 48 butter cookies for Fernanda Gómez.',
      },
      money: {
        title: 'You see what you kept.',
        text: 'What you collected minus what you spent, month by month, no notebook or calculator.',
        points: ['What you are owed, in plain sight.', 'Your expenses for the month in one place.', 'How much you earn on each order.'],
        alt: 'December finances in AyeKitchen: you kept $822.00; you collected $1,740.00 and spent $918.00.',
      },
      catalog: {
        title: 'Your prices, brand by brand.',
        text: 'Every ingredient keeps the brands and stores where you buy it, and the math uses your latest price.',
        points: ['See which store is cheapest.', 'Keep track of what is in your pantry.', 'Your shopping list comes from your orders.'],
        alt: 'AyeKitchen catalog with ingredients, their brand and their price per kilo or liter.',
      },
    },
    note: 'App screens in Spanish, with sample data.',
    cups: {
      title: 'You measure in cups. The app does the math.',
      text: 'You buy flour by the kilo and the recipe asks for cups. Pick how many it takes:',
      control: 'Cups of flour',
      one: 'cup of flour',
      many: 'cups of flour',
      grams: 'that’s',
      cost: 'and costs you',
      example: 'Example with flour at $32.90 a kilo and 125 g per cup.',
      nested: 'And your frosting, filling or base sponge can be ingredients of another recipe: build them once, use them everywhere.',
    },
    home: {
      title: 'Made for your kitchen',
      claims: [
        { title: 'Works offline.', text: 'Everything is saved and calculated on your phone, even with no signal in your kitchen.' },
        { title: 'Backs itself up.', text: 'Switch phones, sign in with your Aye account and get your recipes, orders and prices back.' },
        { title: 'Keeps photos.', text: 'How the cake turned out, or the packaging of the brand that works for you.' },
      ],
      altBusiness: 'First AyeKitchen screen: questions about your business name and how much you want to earn.',
      altOffline: 'AyeKitchen welcome screen: everything lives on your phone.',
    },
    faq: {
      title: 'Frequently asked questions',
      items: [
        { q: 'How much does it cost?', a: 'AyeKitchen is free. You can use recipe costing, orders, finances and inventory without paying anything. There are no ads and we never ask for a card.' },
        {
          q: 'Do I need internet?',
          a: 'Only to sign in the first time with your Apple account or your email. After that you can cost recipes, log orders and track your inventory offline, even if your kitchen has no signal. When the internet comes back, the app sends your backup on its own.',
        },
        {
          q: 'Where is my information stored?',
          a: 'Everything is stored and calculated on your phone, which is why the app is fast. While you use it, an automatic backup is sent to your Aye account every few minutes: if you switch or lose your phone, sign in with the same account and get your recipes, orders and prices back. We never sell or share your information.',
        },
        { q: 'Does it work on Android?', a: 'For now AyeKitchen is only available for iPhone. If you would like an Android version, write to us: knowing how many people want it helps us decide when to build it.' },
        {
          q: 'How do I delete my data or my account?',
          a: 'In the app, tap your account icon on "Inicio". You have two options: "Borrar mis datos de AyeKitchen" deletes your recipes, orders and backups but keeps your Aye account; "Eliminar mi cuenta Aye" deletes everything, including the account you use in the other AyeApps apps. Both are permanent.',
        },
      ],
    },
    support: {
      title: 'Need help?',
      text: 'If something does not work as expected, you have a question or an idea for the app, write to us. The person who builds AyeKitchen answers directly, within 24 hours.',
      emailLabel: 'Email us',
      whatsappLabel: 'Message us on WhatsApp',
      note: 'If it is a problem, tell us what you were doing when it happened and, if you can, send a screenshot. That helps us fix it faster.',
    },
    closing: {
      title: 'Do your math in minutes, not in a notebook.',
      privacy: 'Privacy notice',
      support: 'Support',
    },
  },
}
