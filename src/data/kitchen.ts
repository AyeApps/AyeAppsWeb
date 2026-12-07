// Se llenará con https://apps.apple.com/mx/app/id6828682144 cuando Apple apruebe la app.
export const appStoreUrl: string | null = null

export type KitchenIcon = 'calculator' | 'clipboard' | 'wallet' | 'package' | 'wifi' | 'cloud' | 'camera'

export interface KitchenCopy {
  meta: { title: string; description: string }
  hero: {
    tag: string
    title: string
    sub: string
    ctaSoon: string
    ctaDownload: string
    secondary: string
    note: string
  }
  phone: {
    alt: string
    recipe: string
    yields: string
    cost: string
    perServing: string
    suggest: string
    profit: string
    ingredients: string[]
  }
  features: {
    title: string
    items: { icon: KitchenIcon; title: string; bullets: string[] }[]
  }
  strip: {
    title: string
    items: { icon: KitchenIcon; title: string; text: string }[]
  }
  faq: {
    title: string
    items: { q: string; a: string }[]
  }
  support: { title: string; text: string; emailLabel: string; whatsappLabel: string; note: string }
  closing: { title: string; privacy: string; support: string; contact: string }
}

export const kitchen: Record<'es' | 'en', KitchenCopy> = {
  es: {
    meta: {
      title: 'AyeKitchen — Costos y pedidos para reposteras',
      description:
        'Saca el costo real de tus recetas con los precios de tus tiendas, descubre cuánto cobrar y lleva tus pedidos en un solo lugar. App gratis para iPhone.',
    },
    hero: {
      tag: 'App para iPhone · Para reposteras',
      title: 'Cuánto te cuesta de verdad cada pastel.',
      sub: 'Saca el costo real de tus recetas con los precios de tus tiendas, descubre cuánto cobrar para que te quede ganancia y lleva tus pedidos en un solo lugar.',
      ctaSoon: 'Muy pronto en el App Store',
      ctaDownload: 'Descargar en el App Store',
      secondary: 'Ver cómo funciona',
      note: 'Gratis · Funciona sin internet · Hecha en Querétaro',
    },
    phone: {
      alt: 'Ejemplo de la pantalla de costo de una receta',
      recipe: 'Pastel de chocolate',
      yields: 'Rinde 12 porciones',
      cost: 'Te cuesta $182.40',
      perServing: 'Por porción $15.20',
      suggest: 'Te sugerimos cobrar $420',
      profit: 'Te quedan $237.60 de ganancia',
      ingredients: ['Harina · 375 g · $9.40', 'Cacao · 80 g · $28.00', 'Mantequilla · 225 g · $61.50'],
    },
    features: {
      title: 'Todo lo de tu negocio, en tu teléfono.',
      items: [
        {
          icon: 'calculator',
          title: 'Costea tus recetas',
          bullets: [
            'Tus ingredientes con su marca, tienda y precio real.',
            'Escribe en tazas y cucharadas; la app convierte sola.',
            'Costo por receta, por porción y por pieza.',
          ],
        },
        {
          icon: 'clipboard',
          title: 'Lleva tus pedidos',
          bullets: [
            'Fecha y hora de entrega, cliente y anticipo.',
            'Pendiente, en proceso, entregado.',
            'Cuántas tandas necesitas para cada pedido.',
          ],
        },
        {
          icon: 'wallet',
          title: 'Tu dinero en orden',
          bullets: ['Lo que ya cobraste y lo que te deben.', 'Tus gastos del mes.', 'Cuánto ganas en cada pedido.'],
        },
        {
          icon: 'package',
          title: 'Inventario y compras',
          bullets: [
            'Lo que tienes en tu alacena, con aviso cuando se acaba.',
            'Lista de compras a partir de tus pedidos.',
            'En qué tienda te sale más barato.',
          ],
        },
      ],
    },
    strip: {
      title: 'Hecha para la cocina',
      items: [
        { icon: 'wifi', title: 'Funciona sin internet', text: 'Todo se guarda y se calcula en tu teléfono.' },
        { icon: 'cloud', title: 'Respaldo automático', text: 'Tu información se respalda sola en tu cuenta Aye.' },
        { icon: 'camera', title: 'Fotos de referencia', text: 'Guarda cómo queda una receta o el empaque de una marca.' },
      ],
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
      contact: 'Contacto',
    },
  },
  en: {
    meta: {
      title: 'AyeKitchen — Costs and orders for home bakers',
      description:
        'Get the real cost of your recipes with your own store prices, find out what to charge, and keep your orders in one place. Free iPhone app.',
    },
    hero: {
      tag: 'iPhone app · For home bakers',
      title: 'What each cake really costs you.',
      sub: 'Get the real cost of your recipes using your stores’ prices, find out what to charge so you make a profit, and keep your orders in one place.',
      ctaSoon: 'Coming soon to the App Store',
      ctaDownload: 'Download on the App Store',
      secondary: 'See how it works',
      note: 'Free · Works offline · Made in Querétaro',
    },
    phone: {
      alt: 'Example of a recipe cost screen',
      recipe: 'Chocolate cake',
      yields: 'Makes 12 servings',
      cost: 'Costs you $182.40',
      perServing: 'Per serving $15.20',
      suggest: 'We suggest charging $420',
      profit: 'You keep $237.60 in profit',
      ingredients: ['Flour · 375 g · $9.40', 'Cocoa · 80 g · $28.00', 'Butter · 225 g · $61.50'],
    },
    features: {
      title: 'Your whole business, on your phone.',
      items: [
        {
          icon: 'calculator',
          title: 'Cost your recipes',
          bullets: [
            'Your ingredients with their brand, store and real price.',
            'Write in cups and spoonfuls; the app converts on its own.',
            'Cost per recipe, per serving and per piece.',
          ],
        },
        {
          icon: 'clipboard',
          title: 'Track your orders',
          bullets: [
            'Delivery date and time, customer and deposit.',
            'Pending, in progress, delivered.',
            'How many batches you need for each order.',
          ],
        },
        {
          icon: 'wallet',
          title: 'Your money, in order',
          bullets: ['What you have already collected and what you are owed.', 'Your expenses for the month.', 'How much you earn on each order.'],
        },
        {
          icon: 'package',
          title: 'Inventory and shopping',
          bullets: [
            'What is in your pantry, with an alert when it runs out.',
            'A shopping list built from your orders.',
            'Which store is cheapest for each item.',
          ],
        },
      ],
    },
    strip: {
      title: 'Made for the kitchen',
      items: [
        { icon: 'wifi', title: 'Works offline', text: 'Everything is saved and calculated on your phone.' },
        { icon: 'cloud', title: 'Automatic backup', text: 'Your information backs itself up to your Aye account.' },
        { icon: 'camera', title: 'Reference photos', text: 'Save how a recipe turns out or a brand’s packaging.' },
      ],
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
      contact: 'Contact',
    },
  },
}
