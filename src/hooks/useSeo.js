import { useEffect } from 'react'
import { SEO, SITE } from '../config/site'

function setAttr(selector, attribute, value) {
  const element = document.head.querySelector(selector)
  if (element) element.setAttribute(attribute, value)
}

export function canonicalUrl(path) {
  return path === '/' ? `${SITE.origin}/` : `${SITE.origin}${path}`
}

export function useSeo(path) {
  useEffect(() => {
    const entry = SEO[path]
    if (!entry) return
    const url = canonicalUrl(path)
    document.title = entry.title
    // 404.html nasce con noindex: va tolto se da lì si naviga verso una pagina vera.
    document.head.querySelector('meta[name="robots"]')?.remove()
    setAttr('meta[name="description"]', 'content', entry.description)
    setAttr('link[rel="canonical"]', 'href', url)
    setAttr('meta[property="og:site_name"]', 'content', entry.siteName)
    setAttr('meta[property="og:title"]', 'content', entry.title)
    setAttr('meta[property="og:description"]', 'content', entry.description)
    setAttr('meta[property="og:url"]', 'content', url)
    setAttr('meta[property="og:image"]', 'content', SITE.origin + entry.image)
    setAttr('meta[property="og:image:alt"]', 'content', entry.title)
  }, [path])
}

export function useNoIndex(title) {
  useEffect(() => {
    document.title = title
    if (document.head.querySelector('meta[name="robots"]')) return
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex'
    document.head.appendChild(meta)
  }, [title])
}
