const STORAGE_KEY = 'orma_cookie_consent'

// Con "Blocca tutti i cookie" Safari lancia un errore al solo accesso a localStorage:
// la scelta resta allora valida fino alla chiusura della pagina.
let memory = null

export function readConsent() {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? memory
  } catch {
    return memory
  }
}

export function writeConsent(value) {
  memory = value
  try {
    localStorage.setItem(STORAGE_KEY, value)
  } catch {
    // Memoria del browser non disponibile: basta il valore in memoria.
  }
}
