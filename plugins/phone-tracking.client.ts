/**
 * Un seul écouteur, sur le document, pour tous les liens `tel:` du site :
 * ceux d'aujourd'hui (en-tête, pied de page, contact rapide, page contact,
 * mentions légales, page d'erreur) comme ceux qu'on ajoutera.
 *
 * Phase de capture : un `stopPropagation` posé ailleurs n'empêche pas la
 * mesure. Pas de `preventDefault` ni d'attente : l'appel part tout de suite,
 * que la balise soit chargée, bloquée ou absente (bandeau refusé — alors
 * `window.gtag` n'existe pas et rien n'est envoyé).
 */
export default defineNuxtPlugin(() => {
  const { trackPhoneConversion } = useMarketing()
  document.addEventListener('click', (event) => {
    if (isPhoneLinkClick(event.target)) trackPhoneConversion()
  }, { capture: true })
})
