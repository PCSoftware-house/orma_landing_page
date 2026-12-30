import { ChefHat, CreditCard, Globe, Receipt, UtensilsCrossed } from 'lucide-react'

export const SYNC = {
  badge: 'Opzionale',
  eyebrow: 'Sito collegato',
  title: 'Il tuo sito web, collegato a Orma.',
  body: 'Orma funziona da solo. Se vuoi, lo colleghiamo al sito web del tuo locale: menu, prenotazioni ed eventi si sincronizzano in automatico.',
  nodes: [
    { id: 'web', icon: Globe, label: 'Sito web', detail: 'Menu, eventi, prenotazioni' },
    { id: 'orma', icon: null, label: 'Orma', detail: 'Gestionale' },
    { id: 'floor', icon: ChefHat, label: 'Sala e cucina', detail: 'Palmari, QR, KDS' },
  ],
  caption:
    'Cambi un prezzo o disattivi un piatto: sito, QR al tavolo e palmare si aggiornano insieme.',
  link: { label: 'Non hai ancora un sito? Lo realizziamo noi', to: '/websites' },
}

export const CLIENTS_INTRO = {
  eyebrow: 'Clienti',
  title: 'Chi ha scelto Orma.',
}

export const CLIENT_MODULES = [
  { icon: CreditCard, label: 'Cassa', detail: 'Conti e incassi' },
  { icon: Receipt, label: 'Comande', detail: 'Dal banco alla cucina' },
  { icon: UtensilsCrossed, label: 'Menu', detail: 'Prezzi e disponibilità' },
]

// Campi da completare appena arrivano i dati: finché sono null la pagina non li mostra
// (city, url) o usa un segnaposto (logo → monogramma).
export const CLIENTS = [
  {
    name: 'Il Principe della Graffa',
    monogram: 'PG',
    logo: null,
    sector: 'Ristorazione',
    city: null,
    url: null,
    description: 'Cliente di Orma, il gestionale per la ristorazione.',
    // Da impostare a CLIENT_MODULES (o a una parte) quando è confermato cosa usa: finché è null non si vede.
    modules: null,
  },
]

export const CLIENTS_CTA = {
  title: 'Il prossimo può essere il tuo locale.',
  body: 'Ti mostriamo Orma dal vivo, sulle esigenze della tua sala.',
  label: 'Richiedi una demo',
  to: '/orma#contatti',
}
