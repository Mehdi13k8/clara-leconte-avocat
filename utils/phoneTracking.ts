/**
 * Mesure des clics sur le numéro du cabinet, sans DOM ni gtag : les tests
 * l'importent directement sous `node --test`.
 *
 * Rien de ce qui part vers Google ne dépend de la personne qui clique : ni
 * numéro, ni e-mail, même hachés (secret professionnel de l'avocate). Seul
 * le fait qu'un clic a eu lieu est transmis.
 */

export const PHONE_CLICK_EVENT = 'phone_click'

/** Tout lien d'appel, quelle que soit la casse du schéma (`tel:`, `TEL:`). */
export const PHONE_LINK_SELECTOR = 'a[href^="tel:" i]'

interface ClosestCapable {
  closest(selector: string): unknown
}

/** Le clic vise-t-il un lien `tel:`, ou un élément à l'intérieur d'un tel lien ? */
export function isPhoneLinkClick(target: unknown): boolean {
  if (!target || typeof (target as ClosestCapable).closest !== 'function') return false
  return Boolean((target as ClosestCapable).closest(PHONE_LINK_SELECTOR))
}

/**
 * Les appels gtag d'un clic sur le numéro : l'événement `phone_click`, puis
 * la conversion Google Ads si son identifiant `send_to` est configuré.
 */
export function phoneClickGtagCalls(sendTo: string | undefined | null): unknown[][] {
  const calls: unknown[][] = [['event', PHONE_CLICK_EVENT, { page_type: 'phone' }]]
  if (sendTo) {
    calls.push(['event', 'conversion', { send_to: sendTo, value: 1, currency: 'EUR' }])
  }
  return calls
}
