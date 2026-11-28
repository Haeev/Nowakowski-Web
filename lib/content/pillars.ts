import {
  Eye,
  Gauge,
  MessageCircle,
  Unlock,
  type LucideIcon,
} from "lucide-react"

export type Pillar = {
  icon: LucideIcon
  title: string
  description: string
}

export const PILLARS: Pillar[] = [
  {
    icon: Eye,
    title: "Vous voyez avant de payer",
    description:
      "La maquette existe avant la commande. Vous achetez ce que vous avez sous les yeux, pas une promesse.",
  },
  {
    icon: Gauge,
    title: "Mesurable",
    description:
      "Vitesse et accessibilité se mesurent avec l'outil de Google. Vous pouvez comparer votre site actuel et la maquette vous-même.",
  },
  {
    icon: Unlock,
    title: "Libre de partir",
    description:
      "Trois mois d'engagement au plus. Le nom de domaine est à vous, les fichiers du site aussi.",
  },
  {
    icon: MessageCircle,
    title: "Une seule personne",
    description:
      "Vous m'écrivez, je réponds par écrit sous 48 heures ouvrées. Pas de standard, pas de commercial, pas d'appel à caler.",
  },
]

export type Commitment = {
  title: string
  accent?: boolean
}

export const COMMITMENTS: Commitment[] = [
  { title: "Tout par écrit, sans appel" },
  { title: "Sans jargon inutile", accent: true },
  { title: "Aucune promesse de référencement" },
]
