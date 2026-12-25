/**
 * La mesure des clics sur le numéro : quels clics comptent, et ce qui part
 * vers Google — jamais une donnée personnelle.
 *
 *     npm test
 */
import { test, describe } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { isPhoneLinkClick, PHONE_CLICK_EVENT, PHONE_LINK_SELECTOR, phoneClickGtagCalls } from '../utils/phoneTracking.ts'

const site = JSON.parse(readFileSync(new URL('../content/site.json', import.meta.url), 'utf8'))
const SEND_TO = 'AW-18410000471/exemple'

/** Un élément minimal : `closest` répond pour le sélecteur des liens d'appel. */
function element(insidePhoneLink: boolean) {
  return {
    closest: (selector: string) => (selector === PHONE_LINK_SELECTOR && insidePhoneLink ? {} : null),
  }
}

describe('isPhoneLinkClick', () => {
  test('un clic dans un lien tel: compte, ailleurs non', () => {
    assert.equal(isPhoneLinkClick(element(true)), true)
    assert.equal(isPhoneLinkClick(element(false)), false)
  })

  test('une cible sans closest (texte, document, rien) ne lève pas', () => {
    for (const target of [null, undefined, {}, 'texte', 42]) {
      assert.equal(isPhoneLinkClick(target), false)
    }
  })

  test('le sélecteur vise les liens tel:, casse ignorée', () => {
    assert.equal(PHONE_LINK_SELECTOR, 'a[href^="tel:" i]')
  })
})

describe('phoneClickGtagCalls', () => {
  test('sans identifiant configuré, seul phone_click part', () => {
    for (const sendTo of ['', undefined, null]) {
      assert.deepEqual(phoneClickGtagCalls(sendTo), [['event', PHONE_CLICK_EVENT, { page_type: 'phone' }]])
    }
  })

  test('avec identifiant, la conversion suit, valeur 1 €', () => {
    assert.deepEqual(phoneClickGtagCalls(SEND_TO), [
      ['event', 'phone_click', { page_type: 'phone' }],
      ['event', 'conversion', { send_to: SEND_TO, value: 1, currency: 'EUR' }],
    ])
  })

  test('aucune donnée personnelle ni numéro dans ce qui part', () => {
    const sent = JSON.stringify(phoneClickGtagCalls(SEND_TO))
    for (const forbidden of [site.identity.phoneHref, site.identity.phone, site.identity.email, 'user_data', 'phone_number', 'email']) {
      assert.equal(sent.includes(forbidden), false, `${forbidden} ne doit pas partir vers Google`)
    }
  })
})
