// Sends a GA4 event via gtag. Does nothing if GA hasn't loaded
// (e.g. the visitor hasn't accepted analytics cookies).
export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return
  window.gtag('event', name, params)
}
