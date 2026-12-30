import { Globe, MonitorSmartphone, MousePointerClick, Puzzle, Ruler, Zap } from 'lucide-react'

export const HERO = {
  eyebrow: 'Chi siamo',
  title: 'Due servizi, un solo team.',
  body: 'Siamo PC Software. Sviluppiamo Orma, il gestionale per la ristorazione, e realizziamo siti web su misura per studi, brand e aziende.',
}

export const PRINCIPLES_INTRO = {
  eyebrow: 'Visione',
  title: 'Come costruiamo.',
  body: 'Quattro principi che guidano ogni progetto, dal gestionale ai siti web.',
}

export const PRINCIPLES = [
  {
    icon: Zap,
    title: 'Veloce prima di tutto',
    body: 'Una comanda deve arrivare subito in cucina, una pagina deve aprirsi subito sul telefono.',
  },
  {
    icon: Ruler,
    title: 'Solo quello che serve',
    body: 'Partiamo da come lavori tu e costruiamo le funzioni utili, senza aggiungere il resto.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Sui dispositivi che già esistono',
    body: 'Smartphone, tablet e computer: niente hardware dedicato, per te e per chi ti visita.',
  },
  {
    icon: MousePointerClick,
    title: 'Interfacce immediate',
    body: 'Poche azioni, chiare. Chi usa quello che facciamo non deve seguire un corso.',
  },
]

export const ECOSYSTEM_INTRO = {
  eyebrow: 'Cosa facciamo',
  title: 'Scegli quello che ti serve.',
  body: 'Ogni servizio è indipendente dagli altri.',
}

export const ECOSYSTEM = [
  {
    id: 'orma',
    icon: null,
    title: 'Orma — Gestionale',
    body: "Cassa, sala, comande, prenotazioni e analytics in un'unica piattaforma.",
    to: '/orma',
    cta: 'Scopri Orma',
  },
  {
    id: 'websites',
    icon: Globe,
    title: 'Siti web su misura',
    body: 'Siti custom per studi, brand e aziende, dal design alla pubblicazione.',
    to: '/websites',
    cta: 'Scopri i siti web',
  },
  {
    id: 'custom',
    icon: Puzzle,
    title: 'Soluzioni custom',
    body: 'Integrazioni e strumenti su misura per esigenze che un prodotto standard non copre.',
    to: '/about#contatti',
    cta: 'Parliamone',
  },
]

export const TEAM_INTRO = {
  eyebrow: 'Team',
  title: 'Le persone dietro PC Software.',
  body: 'Parli direttamente con chi progetta e sviluppa il software.',
}

export const CONTACT = {
  title: 'Hai un progetto su misura?',
  body: "Integrazioni, strumenti interni, prodotti digitali: raccontaci cosa ti serve.",
}
