// Dopo `vite build`: scrive un HTML per ogni rotta di SEO con title, description,
// canonical e Open Graph corretti, così anteprime social e crawler senza JS li leggono.
// Ogni rotta esce due volte: dist/orma/index.html (Vercel) e dist/orma.html, perché con la sola
// cartella Cloudflare reindirizzerebbe /orma a /orma/, che non è l'URL canonico.
// dist/404.html è la pagina servita per gli indirizzi inesistenti.
import { access, mkdir, readFile, writeFile } from 'node:fs/promises'
import { SEO, SITE, siteFor, THEME_COLOR } from '../src/config/site.js'

const DIST = new URL('../dist/', import.meta.url)

function escapeAttr(value) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
}

function replaceOnce(html, pattern, replacement, label) {
  if (!pattern.test(html)) throw new Error(`postbuild-head: tag non trovato in index.html (${label})`)
  return html.replace(pattern, replacement)
}

function setMeta(html, attribute, key, value) {
  const pattern = new RegExp(`(<meta ${attribute}="${key}" content=")[^"]*(")`)
  return replaceOnce(html, pattern, (_, start, end) => start + escapeAttr(value) + end, key)
}

async function emit(files, html) {
  for (const file of files) {
    await writeFile(new URL(file, DIST), html)
    console.log(`postbuild-head: dist/${file}`)
  }
}

// Colori del sito già nel primo HTML: niente lampo di un altro colore mentre si carica.
function setSite(html, id) {
  const marked = replaceOnce(html, /(<html[^>]* data-site=")[^"]*(")/, (_, start, end) => start + id + end, 'data-site')
  return setMeta(marked, 'name', 'theme-color', THEME_COLOR[id])
}

const template = await readFile(new URL('index.html', DIST), 'utf8')

for (const [path, entry] of Object.entries(SEO)) {
  const url = path === '/' ? `${SITE.origin}/` : `${SITE.origin}${path}`
  let html = setSite(template, siteFor(path).id)
  html = replaceOnce(html, /<title>[^<]*<\/title>/, () => `<title>${escapeAttr(entry.title)}</title>`, 'title')
  html = setMeta(html, 'name', 'description', entry.description)
  html = replaceOnce(
    html,
    /(<link rel="canonical" href=")[^"]*(")/,
    (_, start, end) => start + url + end,
    'canonical',
  )
  html = setMeta(html, 'property', 'og:site_name', entry.siteName)
  html = setMeta(html, 'property', 'og:title', entry.title)
  html = setMeta(html, 'property', 'og:description', entry.description)
  html = setMeta(html, 'property', 'og:url', url)
  html = setMeta(html, 'property', 'og:image', SITE.origin + entry.image)
  html = setMeta(html, 'property', 'og:image:alt', entry.title)
  await access(new URL(`.${entry.image}`, DIST))

  const name = path.slice(1)
  if (name) await mkdir(new URL(`${name}/`, DIST), { recursive: true })
  await emit(name ? [`${name}/index.html`, `${name}.html`] : ['index.html'], html)
}

const notFound = replaceOnce(
  setSite(template, siteFor('/404').id)
    .replace(/\s*<link rel="canonical"[^>]*>/, '')
    .replace(/\s*<meta (?:property="og:|name="twitter:)[^>]*>/g, ''),
  /<title>[^<]*<\/title>/,
  () => '<title>Pagina non trovata — PC Software</title>\n    <meta name="robots" content="noindex" />',
  'title 404',
)
await emit(['404.html'], notFound)
