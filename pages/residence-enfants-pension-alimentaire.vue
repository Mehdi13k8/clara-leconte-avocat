<script setup lang="ts">
/**
 * Page « résidence des enfants et pension alimentaire » (18/12/2026).
 *
 * BROUILLON À FAIRE VALIDER PAR MAÎTRE LECONTE avant toute mise en ligne :
 * publiée d'abord sur la préproduction (noindex), jamais directement sur main.
 *
 * Pourquoi cette page : « avocat garde enfant marseille » et « avocat pension
 * alimentaire marseille » sont des mots clés de la campagne, et ils
 * atterrissaient sur /droit-famille, qui traite chacun en une ligne.
 *
 * Mêmes règles de rédaction que /divorce-marseille (RIN, art. 10) :
 * - jamais « spécialiste », « spécialisée », « expert » ;
 * - aucune promesse de résultat, de délai ou de montant (pas de chiffre de
 *   pension, pas de barème recopié : il est indicatif et change) ;
 * - aucune comparaison avec d'autres avocats ;
 * - le droit est dit au niveau d'une information générale, avec l'article du
 *   Code civil, et renvoie au premier échange pour le cas précis.
 *
 * Le droit décrit ici a été relu le 18/12/2026 sur service-public.gouv.fr
 * (pension alimentaire F991, intermédiation financière F1002, garde alternée
 * F1329) et justice.fr (résidence de l'enfant, droit de visite). À relire en
 * cas de réforme.
 */
const site = useSiteContent()

usePageSeo(
  'Garde des enfants et pension alimentaire à Marseille',
  'Résidence alternée ou habituelle, droit de visite, pension alimentaire : ce que décide le juge aux affaires familiales à Marseille. Maître Clara Leconte, avocate.',
  '/residence-enfants-pension-alimentaire'
)

const topics = [
  {
    title: 'La résidence de l’enfant',
    text: 'Après une séparation, l’enfant peut résider en alternance chez chacun de ses parents ou habituellement chez l’un d’eux. Les parents peuvent le fixer d’un commun accord, par une convention que le juge homologue. À défaut d’accord, le juge aux affaires familiales décide, en considération de l’intérêt de l’enfant.',
    ref: 'Code civil, art. 373-2-7 et 373-2-9'
  },
  {
    title: 'Le droit de visite et d’hébergement',
    text: 'Lorsque l’enfant réside chez l’un des parents, l’autre dispose en principe d’un droit de visite et d’hébergement, dont les modalités sont fixées par accord ou par le juge. Lorsque la situation l’exige, le juge peut prévoir que les rencontres aient lieu dans un espace de rencontre.',
    ref: 'Code civil, art. 373-2-9'
  },
  {
    title: 'La pension alimentaire',
    text: 'Chaque parent contribue à l’entretien et à l’éducation de l’enfant à proportion de ses ressources, de celles de l’autre parent et des besoins de l’enfant. Après la séparation, cette contribution prend en général la forme d’une pension versée par un parent à l’autre. Elle ne cesse pas automatiquement à la majorité.',
    ref: 'Code civil, art. 371-2 et 373-2-2'
  },
  {
    title: 'Le versement par la Caf',
    text: 'Lorsque la pension est fixée par un titre exécutoire (jugement, convention homologuée, convention de divorce déposée chez un notaire), elle est en principe versée par l’intermédiaire de la Caf ou de la MSA, qui la collecte auprès d’un parent et la reverse à l’autre. Les parents peuvent l’écarter d’un commun accord, sauf en cas de violences.',
    ref: 'Intermédiation financière (Aripa)'
  }
]

const criteria = [
  'La pratique que les parents avaient suivie jusque-là et leurs accords antérieurs',
  'Les sentiments exprimés par l’enfant, notamment s’il est entendu',
  'L’aptitude de chaque parent à respecter les droits de l’autre',
  'Les éléments recueillis lors d’une éventuelle enquête sociale',
  'Les pressions ou violences, physiques ou psychologiques, exercées par un parent'
]

const steps = [
  'Un premier échange pour comprendre la situation : âge des enfants, organisation actuelle, logement, école, revenus de chacun, et ce sur quoi les parents s’entendent déjà.',
  'La voie choisie : accord rédigé et soumis à l’homologation du juge, ou demande au juge aux affaires familiales du tribunal judiciaire de Marseille, avec les pièces utiles.',
  'Le suivi : audience, décision, puis demande de modification si la situation change (déménagement, changement de revenus, souhait de l’enfant).'
]

const faq = [
  {
    q: 'La résidence alternée est-elle automatique ?',
    a: 'Non. Elle peut être fixée par accord des parents ou décidée par le juge, qui statue selon l’intérêt de l’enfant. Le juge peut aussi l’ordonner à titre provisoire pour une durée déterminée, puis statuer définitivement.'
  },
  {
    q: 'Comment est calculé le montant de la pension alimentaire ?',
    a: 'Selon les ressources de chaque parent, les besoins de l’enfant et le temps passé chez chacun. Le ministère de la Justice publie une table de référence indicative ; le juge n’est pas tenu de l’appliquer. Le montant ne peut être estimé qu’après l’examen de votre situation.'
  },
  {
    q: 'Faut-il un avocat pour saisir le juge aux affaires familiales ?',
    a: 'Pour une demande portant uniquement sur la résidence, le droit de visite ou la pension, hors divorce, l’avocat n’est pas obligatoire. Il l’est dans une procédure de divorce. Être accompagné aide à présenter une demande complète et à préparer l’audience.'
  },
  {
    q: 'L’enfant peut-il être entendu par le juge ?',
    a: 'Oui. Un enfant capable de discernement peut demander à être entendu dans toute procédure qui le concerne. Son audition est de droit lorsqu’il la demande, et il peut être accompagné.'
  },
  {
    q: 'Peut-on modifier une décision déjà rendue ?',
    a: 'Oui, si un élément nouveau le justifie : déménagement, changement de revenus, nouveaux besoins de l’enfant. Les parents peuvent s’accorder et faire homologuer leur accord, ou l’un d’eux peut saisir à nouveau le juge.'
  },
  {
    q: 'Comment sont fixés les honoraires ?',
    a: 'Par une convention d’honoraires écrite, signée avant toute intervention. Les modalités sont détaillées sur la page Honoraires.'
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
      eyebrow="Enfants"
      number="II."
      title="Résidence des enfants et pension alimentaire à Marseille"
      intro="Après une séparation, il faut organiser ce que l’on appelle souvent la « garde » des enfants : où ils résident, quand ils voient chaque parent, comment leurs frais sont partagés. Maître Clara Leconte, avocate au Barreau de Marseille, vous aide à le faire par accord ou devant le juge."
      :crumbs="[
        { label: 'Accueil', to: '/' },
        { label: 'Droit de la famille', to: '/droit-famille' },
        { label: 'Résidence et pension alimentaire' }
      ]"
    />

    <section class="editorial-section">
      <div class="shell expertise-overview">
        <div class="expertise-statement">
          <p class="kicker">Ce qu’il faut régler</p>
          <h2>L’intérêt de l’enfant d’abord, un accord quand c’est possible.</h2>
          <p>Que les parents aient été mariés, pacsés ou non, les mêmes questions se posent. Elles peuvent être réglées par un accord homologué par le juge ou, à défaut, par une décision du juge aux affaires familiales. Les informations ci-dessous sont générales ; elles ne remplacent pas l’examen de votre situation.</p>
        </div>
        <div class="scope-list">
          <p class="list-title">Ce que le juge prend en considération</p>
          <ul>
            <li v-for="item in criteria" :key="item">{{ item }}</li>
          </ul>
          <small class="kids-ref">Code civil, art. 373-2-11</small>
        </div>
      </div>
    </section>

    <section class="kids-topics">
      <div class="shell">
        <ol class="kids-topics__grid">
          <li v-for="topic in topics" :key="topic.title">
            <h3>{{ topic.title }}</h3>
            <p>{{ topic.text }}</p>
            <small>{{ topic.ref }}</small>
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
            <h3>{{ ['Premier échange', 'Accord ou juge', 'Suivi'][index] }}</h3>
            <p>{{ step }}</p>
          </li>
        </ol>
      </div>
    </section>

    <section class="editorial-section kids-faq">
      <div class="shell">
        <div class="section-heading">
          <p class="kicker">Questions fréquentes</p>
          <h2>Ce que l’on demande souvent au premier rendez-vous</h2>
        </div>
        <div class="kids-faq__list">
          <details v-for="item in faq" :key="item.q">
            <summary>{{ item.q }}</summary>
            <p>{{ item.a }}</p>
          </details>
        </div>
        <p class="kids-faq__more">
          Voir aussi : <NuxtLink to="/divorce-marseille">divorce</NuxtLink> ·
          <NuxtLink to="/droit-famille">droit de la famille et droit de l’enfant</NuxtLink> ·
          <NuxtLink to="/honoraires">honoraires</NuxtLink>
        </p>
      </div>
    </section>

    <section class="local-note">
      <div class="shell local-note__inner">
        <p class="kicker">Ancrage local</p>
        <p>Le cabinet est établi {{ site.identity.address }}, {{ site.identity.postalCity }}. Ces demandes relèvent du juge aux affaires familiales du tribunal judiciaire du lieu de résidence de l’enfant et, en appel, de la cour d’appel d’Aix-en-Provence pour les décisions rendues à Marseille.</p>
      </div>
    </section>

    <ContactBand />
  </main>
</template>

<style scoped>
.kids-ref { display: block; margin-top: 14px; color: #8b672f; font-size: .72rem; letter-spacing: .12em; text-transform: uppercase; }
.kids-topics { padding: 0 0 110px; }
.kids-topics__grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 22px; padding: 0; margin: 0; list-style: none; }
.kids-topics__grid li { padding: 30px 34px; background: var(--paper-deep); border-top: 3px solid var(--brass); }
.kids-topics__grid h3 { margin-bottom: 12px; font-size: 1.7rem; }
.kids-topics__grid p { color: var(--muted); }
.kids-topics__grid small { display: block; margin-top: 16px; color: #8b672f; font-size: .72rem; letter-spacing: .12em; text-transform: uppercase; }
.kids-faq__list { display: grid; gap: 0; max-width: 860px; border-top: 1px solid var(--line); }
.kids-faq__list details { padding: 20px 0; border-bottom: 1px solid var(--line); }
.kids-faq__list summary { cursor: pointer; font-family: var(--serif); font-size: 1.35rem; }
.kids-faq__list p { margin-top: 12px; color: var(--muted); max-width: 720px; }
.kids-faq__more { margin-top: 32px; color: var(--muted); font-size: .9rem; }
.kids-faq__more a { color: #8b672f; }
@media (max-width: 760px) {
  .kids-topics__grid { grid-template-columns: 1fr; }
  .kids-topics__grid li { padding: 24px 22px; }
}
</style>
