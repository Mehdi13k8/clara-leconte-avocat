<script setup lang="ts">
/**
 * Page « divorce » (18/12/2026).
 *
 * Pourquoi une page à part : « avocat divorce marseille » est le mot clé qui
 * a apporté la conversion Google Ads de novembre, et il atterrissait sur
 * /droit-famille, qui traite le divorce en une ligne. Google juge une page
 * sur ce qu'elle dit de la recherche ; celle-ci répond à la question posée.
 *
 * Règles de rédaction, à garder si le texte évolue (RIN, art. 10) :
 * - jamais « spécialiste », « spécialisée », « expert » : Maître Leconte n'a
 *   pas de certificat de spécialisation. On écrit « domaine d'intervention » ;
 * - aucune promesse de résultat, de délai ou de montant ;
 * - aucune comparaison avec d'autres avocats, aucun nom de client ;
 * - ce qui est du droit est dit au niveau d'une information générale, avec
 *   l'article du Code civil, et renvoie au premier échange pour le cas précis.
 *
 * Le droit décrit ici a été relu le 18/12/2026 sur service-public.gouv.fr et
 * justice.fr (fiches divorce par consentement mutuel, F10567 ; altération
 * définitive du lien conjugal ; procédure de divorce judiciaire). À relire
 * en cas de réforme.
 */
const site = useSiteContent()

usePageSeo(
  'Avocate divorce Marseille',
  'Divorce amiable ou devant le juge à Marseille : les procédures, les étapes et ce qu’il faut préparer. Maître Clara Leconte, avocate au Barreau de Marseille.',
  '/divorce-marseille'
)

const routes = [
  {
    title: 'Divorce par consentement mutuel',
    text: 'Les deux époux s’accordent sur le principe du divorce et sur toutes ses conséquences. La convention est rédigée par les avocats, chaque époux ayant le sien. Elle est envoyée à chacun par lettre recommandée, ne peut être signée qu’après un délai de réflexion de quinze jours, puis est déposée chez un notaire. Le juge n’intervient pas, sauf si un enfant mineur demande à être entendu par lui.',
    ref: 'Code civil, art. 229-1 à 229-4'
  },
  {
    title: 'Divorce accepté',
    text: 'Les deux époux sont d’accord pour divorcer, mais pas sur toutes les conséquences : la résidence des enfants, une prestation compensatoire, le partage des biens. Le principe de la rupture est acquis ; le juge aux affaires familiales tranche ce qui reste en désaccord.',
    ref: 'Code civil, art. 233 et 234'
  },
  {
    title: 'Altération définitive du lien conjugal',
    text: 'Un époux souhaite divorcer et l’autre s’y oppose. Le divorce peut être demandé lorsque les époux vivent séparés depuis au moins un an, délai apprécié en principe à la date de la demande.',
    ref: 'Code civil, art. 237 et 238'
  },
  {
    title: 'Divorce pour faute',
    text: 'Un époux reproche à l’autre une violation grave ou renouvelée des devoirs du mariage, rendant intolérable le maintien de la vie commune. Les faits doivent être prouvés.',
    ref: 'Code civil, art. 242'
  }
]

const steps = [
  'Un premier échange pour comprendre la situation : enfants, logement, revenus, patrimoine, et ce sur quoi les époux s’entendent déjà. C’est là que se choisit la procédure.',
  'Les pièces et la stratégie : documents utiles, propositions possibles, et pour une procédure judiciaire, la demande devant le juge aux affaires familiales du tribunal judiciaire de Marseille.',
  'Le suivi : échanges avec l’avocat de l’autre époux, audience d’orientation et sur mesures provisoires quand le juge est saisi, puis jugement ou dépôt de la convention.'
]

const consequences = [
  'Résidence des enfants et exercice de l’autorité parentale',
  'Contribution à l’entretien et à l’éducation des enfants',
  'Prestation compensatoire',
  'Logement de la famille pendant et après la procédure',
  'Liquidation du régime matrimonial et partage des biens'
]

const faq = [
  {
    q: 'Faut-il un avocat pour divorcer ?',
    a: 'Oui. Chaque époux doit avoir son propre avocat, que le divorce soit amiable ou judiciaire.'
  },
  {
    q: 'Peut-on divorcer sans passer devant le juge ?',
    a: 'Oui, par consentement mutuel, lorsque les époux sont d’accord sur tout. La convention est alors déposée chez un notaire. Le passage devant le juge redevient nécessaire si un enfant mineur demande à être entendu, ou si l’un des époux est placé sous un régime de protection.'
  },
  {
    q: 'Mon conjoint refuse de divorcer : que faire ?',
    a: 'Le divorce pour altération définitive du lien conjugal est ouvert après au moins un an de séparation. Le divorce pour faute peut aussi être envisagé si des faits graves peuvent être établis. Le choix dépend de votre situation et se discute au premier rendez-vous.'
  },
  {
    q: 'Que se passe-t-il pour les enfants pendant la procédure ?',
    a: 'Lorsque le juge est saisi, des mesures provisoires peuvent être fixées dès le début : résidence des enfants, droit de visite, contribution à leur entretien. Dans un divorce amiable, ces points figurent dans la convention.'
  },
  {
    q: 'Quels documents préparer pour le premier rendez-vous ?',
    a: 'Le livret de famille ou l’acte de mariage, l’éventuel contrat de mariage, les derniers avis d’imposition et justificatifs de revenus, et ce qui concerne le logement et les biens communs. Pour un premier message, ne transmettez aucune pièce : elles seront demandées ensuite.'
  },
  {
    q: 'Comment sont fixés les honoraires ?',
    a: 'Par une convention d’honoraires écrite, signée avant toute intervention : forfait, temps passé, et le cas échéant honoraire de résultat. Les modalités sont détaillées sur la page Honoraires.'
  }
]

useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.map(item => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a }
      }))
    })
  }]
})
</script>

<template>
  <main id="contenu">
    <PageIntro
      eyebrow="Divorce"
      number="II."
      title="Divorce à Marseille : choisir la procédure et être accompagné"
      intro="Amiable ou devant le juge, un divorce se prépare. Maître Clara Leconte, avocate au Barreau de Marseille, vous aide à comprendre les options et à protéger vos intérêts et ceux de vos enfants."
      :crumbs="[
        { label: 'Accueil', to: '/' },
        { label: 'Droit de la famille', to: '/droit-famille' },
        { label: 'Divorce' }
      ]"
    />

    <section class="editorial-section">
      <div class="shell expertise-overview">
        <div class="expertise-statement">
          <p class="kicker">Les quatre procédures</p>
          <h2>Avant tout, savoir sur quoi l’on est d’accord.</h2>
          <p>Le droit français prévoit quatre cas de divorce. Le bon choix dépend de ce que les époux acceptent déjà, de la situation des enfants et de ce qu’il y a à partager. Les informations ci-dessous sont générales ; elles ne remplacent pas l’examen de votre situation.</p>
        </div>
        <div class="scope-list">
          <p class="list-title">Ce que le divorce doit régler</p>
          <ul>
            <li v-for="item in consequences" :key="item">{{ item }}</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="divorce-routes">
      <div class="shell">
        <ol class="divorce-routes__grid">
          <li v-for="route in routes" :key="route.title">
            <h3>{{ route.title }}</h3>
            <p>{{ route.text }}</p>
            <small>{{ route.ref }}</small>
          </li>
        </ol>
      </div>
    </section>

    <section class="process-section">
      <div class="shell">
        <div class="section-heading section-heading--split">
          <div><p class="kicker">L’accompagnement du cabinet</p><h2>Comment se déroule le dossier</h2></div>
          <p>Chaque étape est expliquée avant toute décision engageante, et les honoraires sont fixés par convention dès le premier rendez-vous.</p>
        </div>
        <ol class="process-grid">
          <li v-for="(step, index) in steps" :key="step">
            <span>0{{ index + 1 }}</span>
            <h3>{{ ['Premier échange', 'Stratégie', 'Suivi'][index] }}</h3>
            <p>{{ step }}</p>
          </li>
        </ol>
      </div>
    </section>

    <section class="editorial-section divorce-faq">
      <div class="shell">
        <div class="section-heading">
          <p class="kicker">Questions fréquentes</p>
          <h2>Ce que l’on demande souvent au premier rendez-vous</h2>
        </div>
        <div class="divorce-faq__list">
          <details v-for="item in faq" :key="item.q">
            <summary>{{ item.q }}</summary>
            <p>{{ item.a }}</p>
          </details>
        </div>
        <p class="divorce-faq__more">
          Voir aussi : <NuxtLink to="/droit-famille">droit de la famille et droit de l’enfant</NuxtLink> ·
          <NuxtLink to="/honoraires">honoraires</NuxtLink> ·
          <NuxtLink to="/cabinet">le cabinet</NuxtLink>
        </p>
      </div>
    </section>

    <section class="local-note">
      <div class="shell local-note__inner">
        <p class="kicker">Ancrage local</p>
        <p>Le cabinet est établi {{ site.identity.address }}, {{ site.identity.postalCity }}. Les procédures de divorce relèvent du juge aux affaires familiales du tribunal judiciaire de Marseille et, en appel, de la cour d’appel d’Aix-en-Provence.</p>
      </div>
    </section>

    <ContactBand />
  </main>
</template>

<style scoped>
.divorce-routes { padding: 0 0 110px; }
.divorce-routes__grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 22px; padding: 0; margin: 0; list-style: none; }
.divorce-routes__grid li { padding: 30px 34px; background: var(--paper-deep); border-top: 3px solid var(--brass); }
.divorce-routes__grid h3 { margin-bottom: 12px; font-size: 1.7rem; }
.divorce-routes__grid p { color: var(--muted); }
.divorce-routes__grid small { display: block; margin-top: 16px; color: #8b672f; font-size: .72rem; letter-spacing: .12em; text-transform: uppercase; }
.divorce-faq__list { display: grid; gap: 0; max-width: 860px; border-top: 1px solid var(--line); }
.divorce-faq__list details { padding: 20px 0; border-bottom: 1px solid var(--line); }
.divorce-faq__list summary { cursor: pointer; font-family: var(--serif); font-size: 1.35rem; }
.divorce-faq__list p { margin-top: 12px; color: var(--muted); max-width: 720px; }
.divorce-faq__more { margin-top: 32px; color: var(--muted); font-size: .9rem; }
.divorce-faq__more a { color: #8b672f; }
@media (max-width: 760px) {
  .divorce-routes__grid { grid-template-columns: 1fr; }
  .divorce-routes__grid li { padding: 24px 22px; }
}
</style>
