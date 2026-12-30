import {
  Calculator,
  CalendarCheck,
  FileDown,
  Gauge,
  Images,
  Layers,
  MapPin,
  MessageCircle,
  Sparkles,
} from 'lucide-react'
import azzurramarePreview from '../assets/works/azzurramare.webp'
import madmuvPreview from '../assets/works/madmuv.webp'

export const HERO = {
  eyebrow: 'Siti web su misura',
  titleLines: ['Architettura web su misura.', 'Per studi, brand e imprese.'],
  body: 'Progettiamo e sviluppiamo piattaforme digitali indipendenti, curate nella direzione artistica e ottimizzate nelle prestazioni.',
  notes: ['Design originale', 'Pensato prima per lo smartphone', '100% di tua proprietà'],
}

export const WORKS_INTRO = {
  eyebrow: 'Lavori',
  title: 'Siti che abbiamo realizzato.',
  body: 'Due attività molto diverse, due siti che non si assomigliano. Aprili e provali: è il modo migliore per capire come lavoriamo.',
}

export const WORKS = [
  {
    name: 'Madmuv Studio',
    sector: 'Studio di registrazione',
    description:
      'Sviluppo web ad alto impatto per il settore musicale: estetica dark, layout dinamico e direzione artistica custom.',
    highlights: ['Direzione artistica', 'Animazioni', 'Booking'],
    preview: madmuvPreview,
    url: 'https://madmuv-studio-landing.vercel.app',
  },
  {
    name: 'Azzurramare',
    sector: 'Casa vacanze · Pescara',
    description:
      'Un sito caldo e luminoso che porta dalla foto alla richiesta: si scelgono le date, il preventivo si calcola da solo e si scrive alla proprietaria, senza commissioni.',
    highlights: ['Calendario e preventivo', 'Richiesta su WhatsApp', 'Guida scaricabile'],
    preview: azzurramarePreview,
    url: 'https://azzurramare.vercel.app/',
  },
]

export const PILLARS_INTRO = {
  eyebrow: 'Cosa realizziamo',
  title: 'Un sito che lavora per la tua attività.',
  body: 'Studio, brand, azienda o struttura ricettiva: ogni progetto parte da tre principi, costruiti su misura.',
}

export const PILLARS = [
  {
    id: 'design',
    icon: Sparkles,
    title: 'Design & Brand unici',
    body: 'Nessun template: grafica e codice scritti su misura per raccontare la tua identità e distinguerti dalla concorrenza. Colori, caratteri e tono di voce nascono dalla tua attività, non da un modello già visto.',
    points: ['Grafica disegnata da zero', 'Testi e immagini organizzati insieme a te', 'Animazioni solo dove aiutano'],
  },
  {
    id: 'performance',
    icon: Gauge,
    title: 'Performance & Mobile-First',
    body: 'Caricamenti rapidi e navigazione fluida su ogni dispositivo. Partiamo dallo schermo del telefono e poi allarghiamo a tablet e computer, mai il contrario.',
    points: ['Pagine leggere e immagini ottimizzate', 'Pulsanti e menu comodi da toccare', 'Titoli e anteprime curati per Google e social'],
  },
  {
    id: 'platform',
    icon: Layers,
    title: 'Piattaforme su misura',
    body: 'Un sito può fare più che presentarti. Creiamo soluzioni web attive che lavorano per la tua attività: dai sistemi di prenotazione senza commissioni alla gestione dinamica dei contenuti.',
    points: [
      'Il cliente sceglie, calcola e ti scrive da solo',
      'Le richieste arrivano direttamente a te',
      'Nessun intermediario tra te e chi ti cerca',
    ],
  },
]

export const FEATURES_INTRO = {
  eyebrow: 'Funzioni',
  title: 'Cosa può fare il tuo sito.',
  body: 'Alcune delle funzioni che possiamo inserire. Scegliamo insieme quelle utili alla tua attività e lasciamo fuori le altre.',
}

export const FEATURES = [
  {
    icon: CalendarCheck,
    title: 'Calendario e disponibilità',
    body: 'Chi visita il sito vede le date libere e sceglie la sua, senza dover chiamare per chiedere.',
  },
  {
    icon: Calculator,
    title: 'Preventivo automatico',
    body: 'Il prezzo si calcola in base alle scelte del cliente: stagione, numero di persone, servizi extra.',
  },
  {
    icon: MessageCircle,
    title: 'Richieste su WhatsApp',
    body: 'Un tocco e ti arriva un messaggio già compilato, con tutti i dettagli che ti servono per rispondere.',
  },
  {
    icon: Images,
    title: 'Gallerie e portfolio',
    body: 'Foto e lavori mostrati a tutto schermo, facili da sfogliare e leggeri da caricare anche in mobilità.',
  },
  {
    icon: MapPin,
    title: 'Mappa e dintorni',
    body: 'Dove sei, come raggiungerti e cosa c’è vicino, con le indicazioni pronte da aprire sul telefono.',
  },
  {
    icon: FileDown,
    title: 'Guide e materiali',
    body: 'Cataloghi, listini o guide in PDF da scaricare, sempre a portata di mano per i tuoi clienti.',
  },
]

export const FEATURES_NOTE =
  'Hai in mente qualcosa che non è in elenco? Raccontacelo: ogni sito è scritto da zero, quindi partiamo da quello che serve a te.'

export const PROCESS_INTRO = {
  eyebrow: 'Metodo',
  title: 'Dal primo incontro al sito online.',
  body: 'Quattro passaggi chiari. Parli sempre direttamente con chi progetta e sviluppa il tuo sito.',
}

export const PROCESS = [
  {
    title: 'Analisi',
    body: 'Partiamo dalla tua attività: pubblico, servizi, obiettivi e cosa deve fare il sito. Guardiamo anche quello che hai già, dalle foto ai testi, per capire cosa tenere e cosa rifare.',
    result: 'una proposta con struttura, tempi e costi.',
  },
  {
    title: 'Design',
    body: 'Progettiamo struttura e grafica sulla tua identità, pensando prima allo smartphone. Ti mostriamo la direzione e la sistemiamo insieme prima di scrivere il codice.',
    result: 'l’aspetto del sito, approvato da te.',
  },
  {
    title: 'Sviluppo',
    body: 'Realizziamo il sito su misura, con le funzionalità di cui hai bisogno e nient’altro. Lo proviamo su telefono, tablet e computer, così funziona bene ovunque lo aprano i tuoi clienti.',
    result: 'un sito completo da provare di persona.',
  },
  {
    title: 'Lancio',
    body: 'Pubblichiamo il sito sul tuo dominio e controlliamo insieme che sia tutto a posto: pagine, contatti, richieste e anteprime quando condividi il link.',
    result: 'il tuo sito online, al 100% di tua proprietà.',
  },
]

export const FAQ = {
  title: 'Domande sui siti web',
  body: 'Le cose che è giusto sapere prima di iniziare. Se la tua domanda non è qui, scrivici: ti rispondiamo noi, di persona.',
  cta: { label: 'Fai una domanda', to: '/websites#contatti' },
  items: [
    {
      q: 'Il sito sarà di mia proprietà?',
      a: 'Sì, al 100% tuo.',
    },
    {
      q: 'Quanto costa e quanto tempo serve?',
      a: 'Dipende da pagine e funzionalità. Dopo il primo confronto ti proponiamo struttura, tempi e costi, prima di iniziare.',
    },
    {
      q: 'Posso usare il mio dominio?',
      a: 'Sì, pubblichiamo il sito sul tuo dominio.',
    },
    {
      q: 'Posso ricevere richieste o prenotazioni dal sito?',
      a: 'Sì. Possiamo inserire calendari, preventivi automatici e richieste dirette su WhatsApp, senza commissioni di intermediari.',
    },
    {
      q: 'Posso chiedere modifiche dopo la pubblicazione?',
      a: 'Sì. Ci racconti cosa vuoi cambiare e concordiamo insieme l’intervento.',
    },
  ],
}

export const CONTACT = {
  title: 'Parliamo del tuo sito',
  body: 'Raccontaci la tua attività e cosa vuoi ottenere: ti proponiamo struttura, tempi e costi.',
}
