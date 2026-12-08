import {
  FileOutput,
  Globe,
  Languages,
  LayoutTemplate,
  MapPin,
  MessageCircle,
  Server,
  type LucideIcon,
} from "lucide-react"

/**
 * Source unique de l'offre « site prêt ».
 * Tarifs, CGV, FAQ, données structurées et page de commande lisent ce fichier :
 * un prix ne se change qu'ici.
 */
export const OFFER = {
  name: "Site prêt",
  /** Mise en ligne, payée une fois (euros, TVA non applicable). */
  setupPrice: 290,
  /** Abonnement mensuel (euros, TVA non applicable). */
  monthlyPrice: 29,
  /** Durée d'engagement initiale, en mois. Ensuite résiliable à tout moment. */
  commitmentMonths: 3,
  /** Nombre de pages du site livré. */
  pageCount: 5,
  /** Délai de mise en ligne après commande, en jours. */
  goLiveDays: 7,
  /** La première mensualité est prélevée ce nombre de jours après la commande. */
  firstMonthlyChargeAfterDays: 30,
  /** Version des CGV acceptées à la commande, transmise à Stripe. */
  termsVersion: "2026-12",
  termsUpdatedLabel: "décembre 2026",
} as const

export type OfferInclusion = {
  icon: LucideIcon
  title: string
  description: string
}

export const OFFER_INCLUSIONS: OfferInclusion[] = [
  {
    icon: LayoutTemplate,
    title: `Un site de ${OFFER.pageCount} pages, déjà fait`,
    description:
      "Vous le voyez en entier avant de payer, sur votre téléphone comme sur un ordinateur.",
  },
  {
    icon: Globe,
    title: "Nom de domaine à votre nom",
    description:
      "Il est enregistré pour vous, à votre nom. Il vous appartient dès le premier jour, pas à moi.",
  },
  {
    icon: Server,
    title: "Hébergement et maintenance",
    description:
      "Site hébergé en Europe, sauvegardé, tenu à jour. Vous n'avez rien à installer ni à surveiller.",
  },
  {
    icon: MessageCircle,
    title: "Modifications par simple message",
    description:
      "Un horaire, un tarif, une photo à changer : vous m'écrivez, je mets en ligne.",
  },
  {
    icon: MapPin,
    title: "Fiche Google remise au propre",
    description:
      "Horaires, téléphone, catégories, lien vers le site : votre fiche d'établissement Google est vérifiée et corrigée.",
  },
  {
    icon: Languages,
    title: "Version allemande incluse",
    description:
      "Pour vos clients de Sarre : le site existe aussi en allemand, sans supplément.",
  },
  {
    icon: FileOutput,
    title: "Site exportable",
    description:
      "Si vous partez, vous recevez tous les fichiers du site et vous gardez votre nom de domaine.",
  },
]

/** Ce que l'offre ne comprend pas, dit avant l'achat. */
export const OFFER_EXCLUSIONS: string[] = [
  "Pas d'adresse e-mail hébergée : vous gardez votre adresse actuelle.",
  "Pas de promesse de position sur Google : personne ne peut la garantir honnêtement.",
  "Pas de boutique en ligne ni de développement sur mesure dans ce prix : sur devis.",
]

const euros = (value: number): string => `${value} €`

export const OFFER_LABELS = {
  setup: euros(OFFER.setupPrice),
  monthly: `${euros(OFFER.monthlyPrice)} par mois`,
  /** Phrase de prix complète, réutilisée telle quelle sur tout le site. */
  priceLine: `${euros(OFFER.setupPrice)} de mise en ligne, puis ${euros(OFFER.monthlyPrice)} par mois`,
  commitment: `${OFFER.commitmentMonths} mois d'engagement au plus`,
  goLive: `En ligne sous ${OFFER.goLiveDays} jours`,
} as const
