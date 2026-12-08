import { OFFER, OFFER_LABELS } from "./offer"

const PRICE_ANSWER = `${OFFER_LABELS.priceLine}, avec ${OFFER_LABELS.commitment}. Le prix est le même pour tous et comprend le site de ${OFFER.pageCount} pages, le nom de domaine à votre nom, l'hébergement, les modifications par simple message, la remise au propre de votre fiche Google et une version allemande.`
const TIME_ANSWER = `La maquette existe avant la commande : vous la voyez d'abord. Une fois la commande passée en ligne, le site est mis en ligne sous ${OFFER.goLiveDays} jours.`
const GOOGLE_ANSWER =
  "Je ne promets aucune position sur Google : personne ne peut la garantir honnêtement. Ce que je livre se vérifie : un site rapide, lisible sur téléphone, avec des titres et des informations propres, et une fiche Google remise au propre. Vous pouvez mesurer la vitesse et l'accessibilité vous-même avec l'audit gratuit de ce site."
const EDIT_ANSWER =
  "Pas besoin. Vous m'envoyez vos modifications par message, je les mets en ligne. C'est compris dans l'abonnement, sans interface à apprendre."
const HOSTING_ANSWER = `L'abonnement à ${OFFER_LABELS.monthly} comprend l'hébergement en Europe, la maintenance et le nom de domaine, enregistré à votre nom. Il ne comprend pas d'adresse e-mail : vous gardez la vôtre.`
const PROCESS_ANSWER = `Je prépare la maquette de votre site à partir de ce que votre entreprise affiche publiquement. Vous la regardez. Si elle vous convient, vous commandez et payez en ligne, et le site est en ligne sous ${OFFER.goLiveDays} jours. Ensuite, chaque modification se fait par simple message.`
const DESCRIPTION_SUFFIX = `Maquette prête avant l'achat. ${OFFER_LABELS.priceLine}.`

export type LocalPageSection =
  | "intro"
  | "sectors"
  | "pricing"
  | "trust"
  | "realisations"
  | "process"
  | "faq"
  | "links"

export type LocalFaqItem = {
  question: string
  answer: string
}

export type LocalPage = {
  slug: string
  city: string
  type: "city" | "pillar"
  seo: { title: string; description: string }
  hero: { h1: string; subtitle: string; ctaLabel: string }
  intro: { heading: string; paragraphs: string[] }
  sectors: { heading: string; items: string[] }
  sectionOrder: LocalPageSection[]
  faq: LocalFaqItem[]
  relatedCities?: string[]
  pillarSlug?: string
  blogLinks?: { href: string; label: string }[]
  realisationVille?: string
  contactIntro?: string
}

export const PILLAR_SLUG = "moselle-est"

export const CITY_SLUGS = [
  "forbach",
  "sarreguemines",
  "stiring-wendel",
  "saint-avold",
  "metz",
] as const

export const getLocalPagePath = (slug: string): string =>
  `/creation-site-internet-${slug}`

export const LOCAL_PAGES: LocalPage[] = [
  {
    slug: "forbach",
    city: "Forbach",
    type: "city",
    pillarSlug: PILLAR_SLUG,
    realisationVille: "Forbach",
    seo: {
      title: "Création de site internet à Forbach : la maquette avant l'achat",
      description: `Artisans de Forbach : je prépare la maquette de votre site avant que vous commandiez. ${DESCRIPTION_SUFFIX}`,
    },
    hero: {
      h1: "Votre site internet professionnel à Forbach",
      subtitle:
        "Artisans du bâtiment, commerçants, indépendants : je prépare la maquette de votre site avant que vous commandiez. Vous la regardez, vous décidez.",
      ctaLabel: "Demander ma maquette à Forbach",
    },
    intro: {
      heading: "Pourquoi un site web pour votre activité à Forbach ?",
      paragraphs: [
        "Forbach concentre un tissu dense d'artisans du bâtiment, d'électriciens, de plombiers et de commerces de proximité. Avant d'appeler un professionnel, un habitant regarde le plus souvent son téléphone : il veut savoir ce que vous faites, où vous intervenez et comment vous joindre. Un site lui donne ces réponses en quelques secondes, avec des informations à jour.",
        "La concurrence locale est réelle, mais beaucoup d'entreprises n'ont toujours pas de présence en ligne digne de ce nom. Un site vitrine clair, rapide et lisible sur téléphone donne à vos clients de quoi vous trouver et vous joindre, là où beaucoup n'ont encore que le bouche-à-oreille ou une page Facebook inactive.",
        "Je conçois des sites adaptés aux artisans et PME de Forbach : pages services lisibles, formulaire de contact, affichage mobile impeccable, titres et informations propres, fiche Google remise au propre. Vous gardez un interlocuteur unique, basé à quelques minutes de chez vous.",
      ],
    },
    sectors: {
      heading: "Secteurs que j'accompagne à Forbach et alentours",
      items: [
        "Artisans du bâtiment (maçonnerie, carrelage, peinture)",
        "Électriciens et installateurs",
        "Plombiers et chauffagistes",
        "Commerces de proximité et boutiques",
        "Restaurants et traiteurs",
        "Professions libérales (avocats, experts-comptables, kinésithérapeutes)",
        "Garages et mécaniciens auto",
        "Entreprises de nettoyage et services aux particuliers",
      ],
    },
    sectionOrder: [
      "intro",
      "sectors",
      "pricing",
      "trust",
      "realisations",
      "process",
      "faq",
      "links",
    ],
    faq: [
      {
        question: "Combien coûte un site internet pour un artisan à Forbach ?",
        answer: PRICE_ANSWER,
      },
      {
        question: "Combien de temps faut-il pour avoir mon site en ligne ?",
        answer: TIME_ANSWER,
      },
      {
        question: "Travaillez-vous uniquement avec des clients à Forbach ?",
        answer:
          "Forbach est ma zone de chalandise directe, mais j'accompagne aussi des clients dans toute la Moselle-Est et au-delà. Tout se fait à distance et par écrit : e-mail, formulaire ou WhatsApp.",
      },
      {
        question: "Mon site sera-t-il visible sur Google à Forbach ?",
        answer: GOOGLE_ANSWER,
      },
    ],
    blogLinks: [
      {
        href: "/blog/site-internet-plombier",
        label: "Site internet pour plombier",
      },
      {
        href: "/blog/combien-coute-un-site-internet",
        label: "Combien coûte un site internet ?",
      },
    ],
    contactIntro:
      "Un projet de site à Forbach ? Dites-moi votre métier, je prépare votre maquette.",
  },
  {
    slug: "sarreguemines",
    city: "Sarreguemines",
    type: "city",
    pillarSlug: PILLAR_SLUG,
    realisationVille: "Sarreguemines",
    seo: {
      title: "Création de site internet à Sarreguemines",
      description: `Sites web pour commerçants et artisans à Sarreguemines. ${DESCRIPTION_SUFFIX}`,
    },
    hero: {
      h1: "Votre vitrine en ligne à Sarreguemines",
      subtitle:
        "Commerces du centre-ville, artisans, professions libérales : donnez à vos clients sarregueminois une raison de vous choisir avant même de franchir votre porte.",
      ctaLabel: "Demander ma maquette à Sarreguemines",
    },
    intro: {
      heading: "Un site web au service de votre commerce à Sarreguemines",
      paragraphs: [
        "Sarreguemines, avec son centre historique, ses commerces de rue et son héritage céramique, attire autant les habitants que les visiteurs. Pourtant, beaucoup de commerçants et d'artisans locaux n'ont pas encore de site à la hauteur de leur savoir-faire. Leurs clients n'ont donc nulle part où vérifier un horaire, une prestation ou une adresse.",
        "Un site vitrine bien fait permet de présenter vos horaires, vos services, vos réalisations et un moyen de contact direct. C'est particulièrement utile pour les professions libérales, les restaurateurs et les artisans dont les clients veulent une information fiable avant de se déplacer.",
        "Je crée des sites sobres, rapides et faciles à mettre à jour. Pas de plateforme impersonnelle : vous échangez directement avec moi, et vos modifications passent par un simple message WhatsApp.",
      ],
    },
    sectors: {
      heading: "À qui s'adresse mon offre à Sarreguemines",
      items: [
        "Commerces de centre-ville et boutiques",
        "Artisans d'art et céramistes",
        "Plombiers, chauffagistes et menuisiers",
        "Restaurants, bars et traiteurs",
        "Professions libérales et cabinets médicaux",
        "Agences immobilières et services à la personne",
        "Artisans du bâtiment et rénovation",
        "Associations et structures culturelles",
      ],
    },
    sectionOrder: [
      "intro",
      "sectors",
      "trust",
      "pricing",
      "realisations",
      "process",
      "faq",
      "links",
    ],
    faq: [
      {
        question: "Combien coûte un site pour un commerce à Sarreguemines ?",
        answer: PRICE_ANSWER,
      },
      {
        question: "Puis-je modifier mon site moi-même après la livraison ?",
        answer: EDIT_ANSWER,
      },
      {
        question: "Intervenez-vous à Sarreguemines et dans les communes voisines ?",
        answer:
          "Absolument. Sarreguemines, Grosbliederstroff, Bliesbruck, Woustviller et les alentours font partie de ma zone d'intervention habituelle en Moselle-Est.",
      },
      {
        question: "Proposez-vous l'hébergement et le nom de domaine ?",
        answer: `Oui. ${HOSTING_ANSWER}`,
      },
      {
        question: "Mon site sera-t-il adapté aux mobiles ?",
        answer:
          "Oui. Le site est conçu d'abord pour le téléphone, puis adapté aux écrans plus grands. Vous le vérifiez vous-même sur la maquette avant de commander.",
      },
    ],
    blogLinks: [
      {
        href: "/blog/site-internet-plombier",
        label: "Site internet plombier : guide complet",
      },
      {
        href: "/blog/combien-coute-un-site-internet",
        label: "Tarifs création de site web",
      },
    ],
    contactIntro:
      "Vous avez un commerce ou une activité à Sarreguemines ? Dites-moi votre métier, je prépare votre maquette.",
  },
  {
    slug: "stiring-wendel",
    city: "Stiring-Wendel",
    type: "city",
    pillarSlug: PILLAR_SLUG,
    realisationVille: "Stiring-Wendel",
    seo: {
      title: "Création de site internet à Stiring-Wendel",
      description: `Sites web pour artisans, par un indépendant basé à Stiring-Wendel. ${DESCRIPTION_SUFFIX}`,
    },
    hero: {
      h1: "Création de site web à Stiring-Wendel",
      subtitle:
        "Basé ici même, je connais le terrain. Artisans et PME de Stiring-Wendel : un site pro, un interlocuteur de proximité, zéro intermédiaire.",
      ctaLabel: "Demander ma maquette à Stiring-Wendel",
    },
    intro: {
      heading: "Pourquoi choisir un créateur de sites local à Stiring-Wendel ?",
      paragraphs: [
        "Stiring-Wendel, aux portes de Forbach, abrite de nombreuses PME, artisans et commerces qui font vivre le quotidien du bassin frontalier. Quand vous cherchez un prestataire web, avoir quelqu'un à deux pas de chez vous change la donne : réactivité et compréhension du contexte local.",
        "C'est ici que je suis installé. Je ne suis pas une agence parisienne déconnectée du terrain mosellan. Je travaille en direct avec chaque client, du premier message à la mise en ligne, sans chef de projet ni sous-traitance.",
        "Un site vitrine bien construit donne à un habitant de Stiring-Wendel ou des communes voisines de quoi vous connaître et vous joindre en quelques secondes : ce que vous faites, où, et comment vous appeler.",
      ],
    },
    sectors: {
      heading: "Activités que j'accompagne à Stiring-Wendel",
      items: [
        "Artisans et entreprises du bâtiment",
        "Commerces de proximité",
        "Garages et services automobiles",
        "Coiffeurs, esthéticiennes et bien-être",
        "Professions libérales",
        "Restaurants et food trucks",
        "Entreprises de services (nettoyage, jardinage)",
        "Auto-entrepreneurs et consultants",
      ],
    },
    sectionOrder: [
      "intro",
      "trust",
      "sectors",
      "pricing",
      "process",
      "realisations",
      "faq",
      "links",
    ],
    faq: [
      {
        question: "Êtes-vous vraiment basé à Stiring-Wendel ?",
        answer:
          "Oui, c'est mon adresse professionnelle et ma zone d'intervention principale. Vous m'écrivez par e-mail, par le formulaire ou par WhatsApp, et je réponds par écrit.",
      },
      {
        question: "Quel est le prix d'un site vitrine à Stiring-Wendel ?",
        answer: PRICE_ANSWER,
      },
      {
        question: "En combien de temps mon site sera-t-il prêt ?",
        answer: TIME_ANSWER,
      },
      {
        question: "Puis-je vous confier la maintenance de mon site ?",
        answer: `Oui. ${HOSTING_ANSWER}`,
      },
    ],
    blogLinks: [
      {
        href: "/blog/combien-coute-un-site-internet",
        label: "Prix d'un site internet pour artisan",
      },
    ],
    contactIntro:
      "Basé à Stiring-Wendel, je prépare la maquette de votre site : dites-moi votre métier.",
  },
  {
    slug: "saint-avold",
    city: "Saint-Avold",
    type: "city",
    pillarSlug: PILLAR_SLUG,
    realisationVille: "Saint-Avold",
    seo: {
      title: "Création de site internet à Saint-Avold",
      description: `Sites web pour artisans et commerçants à Saint-Avold. ${DESCRIPTION_SUFFIX}`,
    },
    hero: {
      h1: "Site internet professionnel à Saint-Avold",
      subtitle:
        "Commerces et artisans de Saint-Avold : un site clair et rapide, que vous voyez en maquette avant de le commander.",
      ctaLabel: "Demander ma maquette à Saint-Avold",
    },
    intro: {
      heading: "Votre activité à Saint-Avold mérite une vraie présence en ligne",
      paragraphs: [
        "Saint-Avold est un pôle économique important du sud mosellan, avec un tissu varié de commerces, d'entreprises de services et d'artisans. Dans ce contexte, un site internet sert d'abord à donner une information claire : ce que vous faites, vos horaires, votre zone et un moyen de vous écrire ou de vous appeler.",
        "Un site vitrine professionnel rassure vos prospects avant même le premier contact : ils voient vos services, vos horaires, éventuellement vos réalisations, et peuvent vous joindre en un clic. C'est particulièrement important pour les entreprises de services, la restauration et les professions libérales.",
        "Je travaille avec des artisans et PME de toute la Moselle, dont Saint-Avold et ses environs. Mon approche est directe : un seul interlocuteur, des délais tenus, un prix affiché, le même pour tous.",
      ],
    },
    sectors: {
      heading: "Clients que j'accompagne à Saint-Avold et environs",
      items: [
        "Entreprises de BTP et second œuvre",
        "Commerces et franchises locales",
        "Restaurants et brasseries",
        "Professions libérales et cabinets",
        "Entreprises de nettoyage professionnel",
        "Garages et carrossiers",
        "Services à la personne",
        "Associations sportives et culturelles",
      ],
    },
    sectionOrder: [
      "sectors",
      "intro",
      "pricing",
      "trust",
      "realisations",
      "process",
      "faq",
      "links",
    ],
    faq: [
      {
        question: "Combien coûte un site pour une PME à Saint-Avold ?",
        answer: PRICE_ANSWER,
      },
      {
        question: "Travaillez-vous avec des clients à Saint-Avold ?",
        answer:
          "Oui, Saint-Avold fait partie de ma zone d'intervention en Moselle-Est. Tout se fait à distance et par écrit.",
      },
      {
        question: "Que comprend l'abonnement mensuel ?",
        answer: HOSTING_ANSWER,
      },
      {
        question: "Mon site sera-t-il conforme RGPD ?",
        answer:
          "Le site est hébergé en Union européenne et comporte les mentions légales obligatoires, que vous complétez avec les informations de votre entreprise. Il ne dépose aucun cookie de mesure d'audience par défaut. Si vous ajoutez plus tard un outil qui en dépose, un bandeau de consentement sera nécessaire : c'est sur devis.",
      },
    ],
    blogLinks: [
      {
        href: "/blog/combien-coute-un-site-internet",
        label: "Combien coûte un site pour une PME ?",
      },
    ],
    contactIntro:
      "Un projet de site à Saint-Avold ? Dites-moi votre métier, je prépare votre maquette.",
  },
  {
    slug: "metz",
    city: "Metz",
    type: "city",
    pillarSlug: PILLAR_SLUG,
    realisationVille: "Metz",
    seo: {
      title: "Création de site internet à Metz : sites web pour artisans",
      description: `Sites web pour artisans à Metz. ${DESCRIPTION_SUFFIX}`,
    },
    hero: {
      h1: "Votre site internet professionnel à Metz",
      subtitle:
        "Artisans et commerçants messins : un site vitrine rapide et lisible sur téléphone, que vous voyez en maquette avant de le commander.",
      ctaLabel: "Demander ma maquette à Metz",
    },
    intro: {
      heading: "Pourquoi un site web pour votre activité à Metz ?",
      paragraphs: [
        "Metz concentre un bassin économique dense : artisans du bâtiment, professions libérales, commerces et entreprises de services. Avant de choisir un professionnel, un habitant regarde son téléphone : ce que vous faites, où vous intervenez, comment vous joindre. Un site lui donne ces réponses, avec des informations à jour.",
        "La concurrence en ligne est réelle à Metz, mais beaucoup d'entreprises locales n'ont toujours pas de vitrine web à la hauteur de leur savoir-faire. Un site clair, rapide et lisible sur téléphone montre votre travail à ceux qui vous cherchent, là où d'autres n'ont que le bouche-à-oreille.",
        "Je conçois des sites vitrines pour les artisans et PME de Metz et de la métropole : pages services lisibles, formulaire de contact, affichage mobile impeccable. Un interlocuteur unique, basé en Moselle-Est, à une courte distance de Metz.",
      ],
    },
    sectors: {
      heading: "Secteurs que j'accompagne à Metz et environs",
      items: [
        "Artisans du bâtiment et rénovation",
        "Électriciens et installateurs",
        "Plombiers et chauffagistes",
        "Commerces et boutiques",
        "Restaurants et métiers de bouche",
        "Professions libérales",
        "Entreprises de nettoyage et services",
        "Garages et mécaniciens auto",
      ],
    },
    sectionOrder: [
      "intro",
      "sectors",
      "pricing",
      "trust",
      "realisations",
      "process",
      "faq",
      "links",
    ],
    faq: [
      {
        question: "Combien coûte un site internet pour un artisan à Metz ?",
        answer: PRICE_ANSWER,
      },
      {
        question: "Intervenez-vous à Metz depuis la Moselle-Est ?",
        answer:
          "Oui, Metz fait partie de ma zone d'intervention. Tout se fait à distance et par écrit : e-mail, formulaire ou WhatsApp.",
      },
      {
        question: "Combien de temps pour mettre mon site en ligne ?",
        answer: TIME_ANSWER,
      },
      {
        question: "Mon site sera-t-il visible sur Google à Metz ?",
        answer: GOOGLE_ANSWER,
      },
    ],
    blogLinks: [
      {
        href: "/blog/combien-coute-un-site-internet",
        label: "Combien coûte un site internet ?",
      },
      {
        href: "/blog/site-web-artisan-moselle-2026",
        label: "Site internet pour artisans du bâtiment",
      },
    ],
    contactIntro:
      "Un projet de site à Metz ? Dites-moi votre métier, je prépare votre maquette.",
  },
  {
    slug: PILLAR_SLUG,
    city: "Moselle-Est",
    type: "pillar",
    relatedCities: [...CITY_SLUGS],
    seo: {
      title: "Création de site internet en Moselle-Est",
      description: `Sites web pour artisans de Moselle-Est : Forbach, Sarreguemines, Stiring-Wendel, Saint-Avold. ${DESCRIPTION_SUFFIX}`,
    },
    hero: {
      h1: "Création de sites internet en Moselle-Est",
      subtitle:
        "Forbach, Sarreguemines, Stiring-Wendel, Saint-Avold, Metz : je prépare pour les artisans de l'est de la Moselle des sites rapides et clairs, à voir en maquette avant de commander.",
      ctaLabel: "Demander ma maquette en Moselle-Est",
    },
    intro: {
      heading: "Un partenaire web pour tout le bassin de Moselle-Est",
      paragraphs: [
        "La Moselle-Est, de Forbach à Saint-Avold, regroupe des milliers d'artisans, de commerçants et de PME qui font tourner l'économie locale. Pourtant, une part significative de ces entreprises n'a toujours pas de site internet adapté à la recherche locale sur Google.",
        "Nowakowski Web, c'est un indépendant basé à Stiring-Wendel, spécialisé dans la création de sites vitrines pour les artisans et petites entreprises. Pas de plateforme impersonnelle, pas de sous-traitance : vous travaillez directement avec le créateur du site, du brief à la mise en ligne.",
        "Que vous soyez électricien à Forbach, commerçant à Sarreguemines, artisan à Stiring-Wendel, restaurateur à Saint-Avold ou PME à Metz, je conçois un site rapide, lisible sur téléphone et visible en maquette avant la commande.",
      ],
    },
    sectors: {
      heading: "Qui j'accompagne en Moselle-Est",
      items: [
        "Artisans du bâtiment et du second œuvre",
        "Électriciens, plombiers et chauffagistes",
        "Commerces de proximité et boutiques",
        "Restaurants, traiteurs et métiers de bouche",
        "Professions libérales",
        "Garages et services automobiles",
        "Entreprises de nettoyage et services aux entreprises",
        "Auto-entrepreneurs et consultants indépendants",
      ],
    },
    sectionOrder: [
      "intro",
      "links",
      "sectors",
      "pricing",
      "trust",
      "realisations",
      "process",
      "faq",
    ],
    faq: [
      {
        question: "Dans quelles villes de Moselle-Est intervenez-vous ?",
        answer:
          "Principalement Forbach, Sarreguemines, Stiring-Wendel, Saint-Avold et Metz, ainsi que les communes alentours. La zone s'étend à l'ensemble de la Moselle et du Grand Est.",
      },
      {
        question: "Combien coûte la création d'un site en Moselle-Est ?",
        answer: PRICE_ANSWER,
      },
      {
        question: "Pourquoi choisir un indépendant local plutôt qu'une plateforme en ligne ?",
        answer:
          "Avec une plateforme, vous êtes un numéro. Avec moi, vous avez un interlocuteur unique qui connaît le contexte mosellan, parle votre langue et vous répond lui-même, par écrit. Pas de chatbot, pas de ticket support.",
      },
      {
        question: "Proposez-vous le référencement local (SEO) ?",
        answer: GOOGLE_ANSWER,
      },
      {
        question: "Comment se déroule un projet de A à Z ?",
        answer: PROCESS_ANSWER,
      },
    ],
    blogLinks: [
      {
        href: "/blog/combien-coute-un-site-internet",
        label: "Combien coûte un site internet ?",
      },
      {
        href: "/blog/site-web-artisan-moselle-2026",
        label: "Site internet pour artisans du bâtiment",
      },
    ],
    contactIntro:
      "Un projet de site en Moselle-Est ? Dites-moi votre métier, je prépare votre maquette.",
  },
]

export const getLocalPageBySlug = (slug: string): LocalPage | undefined =>
  LOCAL_PAGES.find((page) => page.slug === slug)

export const getAllLocalPageSlugs = (): string[] =>
  LOCAL_PAGES.map((page) => page.slug)
