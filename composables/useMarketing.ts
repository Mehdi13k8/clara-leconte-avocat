declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    fbq?: (...args: unknown[]) => void
  }
}

export function useMarketing() {
  const config = useRuntimeConfig().public

  function trackContactConversion() {
    if (!import.meta.client) return
    window.gtag?.('event', 'contact_form_submit', { page_type: 'contact' })
    if (config.googleAdsContactConversion) {
      window.gtag?.('event', 'conversion', {
        send_to: config.googleAdsContactConversion,
        value: 1,
        currency: 'EUR'
      })
    }
    window.fbq?.('track', 'Contact')
  }

  /**
   * Clic sur un lien `tel:` (branché dans plugins/phone-tracking.client.ts).
   * Pas d'événement Meta « Contact » : un clic n'est pas une prise de contact.
   * Aucune donnée personnelle : voir utils/phoneTracking.ts.
   */
  function trackPhoneConversion() {
    if (!import.meta.client) return
    try {
      for (const args of phoneClickGtagCalls(config.googleAdsPhoneConversion)) {
        window.gtag?.(...args)
      }
    } catch {
      // Une balise cassée ne doit jamais empêcher l'appel.
    }
  }

  return { trackContactConversion, trackPhoneConversion }
}
