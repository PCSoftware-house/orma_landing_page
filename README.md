# Orma — Sito web & Interactive Demo

> Il sistema operativo di nuova generazione per la gestione della ristorazione (HoReCa).

Questo repository contiene il sito di PC Software, visibile su [getorma.app](https://getorma.app): una pagina di scelta e due siti distinti, **Orma** (gestionale) e **Siti web**.

## 🧭 Rotte

| Path | Pagina |
|---|---|
| `/` | Pagina di scelta tra Orma e Siti web (`/c` reindirizza qui) |
| `/orma` | Landing page di Orma con anteprima interattiva del gestionale |
| `/websites` | Siti web su misura: lavori, metodo, preventivo |
| `/about` | PC Software: visione, servizi, contatti (`/company` reindirizza qui) |

Ogni sito ha marchio, menu, CTA, footer e testi di contatto propri in `SITES` (`src/config/site.js`).

## 🛠️ Stack Tecnologico

- **Framework:** React 18 + Vite + React Router 7
- **Styling:** Tailwind CSS + Lucide React (Icons)
- **Carattere:** Inter, servito dal sito stesso (`src/assets/fonts`), senza richieste a Google Fonts
- **Design System:** nero, grigio chiaro e zafferano; niente sfumature né bagliori

Testi di navigazione, CTA, contatti e SEO stanno in `src/config/site.js`; i testi delle pagine in `src/data/`.
Clienti di Orma: `src/data/orma.js`. Lavori dei siti web: `src/data/websites.js`.

## 📊 Analytics

Consenso e caricamento di GA4 sono in `CookieBanner.jsx`; gli eventi in `src/lib/analytics.js`, inviati solo dopo il consenso:
`page_view` a ogni cambio rotta, `gateway_orma_click`, `gateway_websites_click`, `whatsapp_orma_click`, `whatsapp_websites_click`, `whatsapp_company_click`.

## 🎨 Colori

Sul telefono le file di schede scorrono di lato: basta usare `components/ui/Swipe.jsx` al posto della griglia.

La palette è tutta in cima a `src/index.css` ed è volutamente minima: **nero, grigio chiaro e un solo colore, lo zafferano**.

- Orma, Chi siamo e la metà sinistra della pagina iniziale sono neri; Siti web è grigio chiaro (`data-site`).
- Una scheda può cambiare fondo con `data-tone`: `nero`, `grigio` o `zafferano` (al massimo una zafferano per sezione); `base` riporta ai colori del sito dentro una scheda in tono.
- La demo del gestionale (`data-tone="demo"`) tiene i colori del prodotto.

Se cambi il fondo di un sito, aggiorna anche `THEME_COLOR` in `src/config/site.js` (barra del browser sul telefono) e le immagini in `public/og/`.

## 🌊 Animazioni

I movimenti hanno tre livelli, scelti in `src/hooks/useMotionTier.js`:

- `full`: comparsa delle sezioni allo scorrimento (desktop con mouse)
- `lite`: comparsa più semplice (mobile e touch)
- `static`: nessuna animazione (`prefers-reduced-motion` o risparmio dati)

Per provarli aggiungi `?motion=full`, `?motion=lite` o `?motion=static` all'URL.

## 🚀 Sviluppo Locale

```bash
# Installa le dipendenze
npm install

# Avvia il server di sviluppo
npm run dev

# Compila la build per la produzione
npm run build
```

`npm run build` esegue anche `scripts/postbuild-head.mjs`, che genera un HTML per rotta (`dist/orma/index.html`, `dist/orma.html`, …) con title, description e Open Graph propri, più `dist/404.html`. Le immagini di anteprima social stanno in `public/og/` (1200×630).

`public/_redirects` e `public/_headers` (intestazioni di sicurezza) sono letti da Cloudflare.

## 📄 Licenza

Proprietà riservata — PC Software (Valerio Cataldo & Damiano Pavia).
