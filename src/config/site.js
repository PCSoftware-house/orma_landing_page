// Importato anche da scripts/postbuild-head.mjs: niente JSX né import di asset qui.
export const SITE = { origin: 'https://getorma.app', product: 'Orma', company: 'PC Software' }

// Fondo di ogni sito, usato dalla barra del browser sul telefono: sono i --canvas di src/index.css.
export const THEME_COLOR = { gateway: '#000000', orma: '#000000', websites: '#e8e8e6', company: '#000000' }

const LEGAL = 'Attività in fase di costituzione.'

// Un solo progetto, più "siti": ognuno ha marchio, menu, CTA, footer e testi di contatto propri.
export const SITES = {
  gateway: {
    id: 'gateway',
    home: '/',
    mark: 'company',
    wordmark: 'PC Software',
  },
  orma: {
    id: 'orma',
    home: '/orma',
    mark: 'orma',
    wordmark: 'Orma',
    tagline: 'Il sistema operativo essenziale per la ristorazione.',
    legal: `Orma è un progetto software sviluppato da PC Software. ${LEGAL}`,
    nav: [
      { to: '/orma#flussi', label: 'Funzioni' },
      { to: '/orma#sito', label: 'Sito collegato' },
      { to: '/orma#clienti', label: 'Clienti' },
      { to: '/orma#faq', label: 'FAQ' },
    ],
    cta: { label: 'Prova ora', to: '/orma#contatti' },
    footer: [
      {
        title: 'Prodotto',
        links: [
          { label: 'Anteprima', to: '/orma#prodotto' },
          { label: 'Funzioni', to: '/orma#flussi' },
          { label: 'Collegamento al sito', to: '/orma#sito' },
          { label: 'Clienti', to: '/orma#clienti' },
        ],
      },
      {
        title: 'Supporto',
        links: [
          { label: 'Contattaci', to: '/orma#contatti' },
          { label: 'FAQ', to: '/orma#faq' },
        ],
      },
    ],
    contacts: {
      Damiano: {
        description:
          'Per richiedere un preventivo e capire cosa può fare al caso del tuo locale: ti guida passo passo sul da farsi.',
        whatsappText: 'Ciao Damiano, vorrei capire cosa può fare Orma per il mio locale.',
      },
      Valerio: {
        description:
          'Per problemi tecnici se sei già cliente, o per domande tecniche prima di diventarlo.',
        whatsappText: 'Ciao Valerio, avrei una domanda tecnica su Orma.',
      },
    },
  },
  websites: {
    id: 'websites',
    home: '/websites',
    mark: 'websites',
    wordmark: 'PC Software',
    suffix: 'Siti web',
    tagline: 'Siti web su misura per studi, brand e aziende.',
    legal: `PC Software. ${LEGAL}`,
    nav: [
      { to: '/websites#lavori', label: 'Lavori' },
      { to: '/websites#cosa', label: 'Cosa realizziamo' },
      { to: '/websites#metodo', label: 'Metodo' },
      { to: '/websites#faq', label: 'FAQ' },
    ],
    cta: { label: 'Richiedi un preventivo', to: '/websites#contatti' },
    footer: [
      {
        title: 'Siti web',
        links: [
          { label: 'Lavori', to: '/websites#lavori' },
          { label: 'Cosa realizziamo', to: '/websites#cosa' },
          { label: 'Metodo', to: '/websites#metodo' },
        ],
      },
      {
        title: 'Supporto',
        links: [
          { label: 'Richiedi un preventivo', to: '/websites#contatti' },
          { label: 'FAQ', to: '/websites#faq' },
        ],
      },
    ],
    contacts: {
      Damiano: {
        description:
          'Per richiedere un preventivo e capire quale sito serve alla tua attività: ti guida passo passo sul da farsi.',
        whatsappText: 'Ciao Damiano, vorrei un preventivo per il sito web della mia attività.',
      },
      Valerio: {
        description:
          'Per domande tecniche su funzionalità, dominio e pubblicazione, o se hai già un sito con noi.',
        whatsappText: 'Ciao Valerio, avrei una domanda tecnica su un sito web.',
      },
    },
  },
  company: {
    id: 'company',
    home: '/',
    mark: 'company',
    wordmark: 'PC Software',
    tagline: 'Il gestionale Orma e siti web su misura.',
    legal: `PC Software. ${LEGAL}`,
    nav: [
      { to: '/orma', label: 'Orma' },
      { to: '/websites', label: 'Siti web' },
      { to: '/about', label: 'Chi siamo' },
    ],
    cta: { label: 'Parliamone', to: '/about#contatti' },
    footer: [
      {
        title: 'Cosa facciamo',
        links: [
          { label: 'Orma, il gestionale', to: '/orma' },
          { label: 'Siti web su misura', to: '/websites' },
        ],
      },
      {
        title: 'Supporto',
        links: [{ label: 'Contattaci', to: '/about#contatti' }],
      },
    ],
    contacts: {
      Damiano: {
        description: 'Per raccontarci un progetto e ricevere un preventivo: ti guida passo passo sul da farsi.',
        whatsappText: 'Ciao Damiano, vorrei parlarti di un progetto.',
      },
      Valerio: {
        description: 'Per domande tecniche, integrazioni o supporto se sei già cliente.',
        whatsappText: 'Ciao Valerio, avrei una domanda tecnica.',
      },
    },
  },
}

// Colonna del footer comune a tutti: l'unico passaggio tra un sito e l'altro.
export const COMPANY_COLUMN = {
  title: 'PC Software',
  links: [
    { label: 'Tutti i servizi', to: '/' },
    { label: 'Chi siamo', to: '/about' },
  ],
}

const SITE_BY_PATH = { '/': SITES.gateway, '/orma': SITES.orma, '/websites': SITES.websites }

export function siteFor(pathname) {
  return SITE_BY_PATH[pathname.replace(/(.)\/+$/, '$1')] ?? SITES.company
}

export const CONTACTS = [
  {
    name: 'Damiano',
    role: 'Co-founder & CEO',
    focus: 'Preventivi e consulenza',
    phoneDisplay: '334 854 5132',
    phoneTel: '+393348545132',
    email: 'damiano@getorma.app',
  },
  {
    name: 'Valerio',
    role: 'Co-founder & CTO',
    focus: 'Supporto e domande tecniche',
    phoneDisplay: '351 826 8907',
    phoneTel: '+393518268907',
    email: 'valerio@getorma.app',
  },
]

export const whatsappUrl = (phoneTel, text) =>
  `https://wa.me/${phoneTel.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`

export const SEO = {
  '/': {
    siteName: 'PC Software',
    title: 'PC Software — Gestionale Orma e siti web su misura',
    description:
      'Orma, il gestionale per la ristorazione, oppure un sito web su misura per la tua attività: scegli da dove partire.',
    image: '/og/home.png',
  },
  '/orma': {
    siteName: 'Orma',
    title: 'Orma — Il gestionale per la ristorazione',
    description:
      'Cassa, sala, comande, prenotazioni e cucina in un’unica piattaforma, collegabile al sito web del tuo locale.',
    image: '/og/orma.png',
  },
  '/websites': {
    siteName: 'PC Software',
    title: 'Siti web su misura per studi, brand e aziende — PC Software',
    description:
      'Progettiamo e sviluppiamo siti web custom, veloci e 100% tuoi, per qualsiasi settore. Guarda i lavori e richiedi un preventivo.',
    image: '/og/websites.png',
  },
  '/about': {
    siteName: 'PC Software',
    title: 'Chi siamo — PC Software',
    description:
      'Chi c’è dietro PC Software: sviluppiamo Orma, il gestionale per la ristorazione, e realizziamo siti web su misura.',
    image: '/og/about.png',
  },
}
