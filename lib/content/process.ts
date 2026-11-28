import { OFFER } from "./offer"

export type ProcessStep = {
  step: number
  title: string
  duration: string
  description: string
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    title: "Je prépare votre maquette",
    duration: "Avant de vous écrire",
    description:
      "À partir de ce que votre entreprise affiche déjà publiquement : nom, métier, ville. Sans votre logo ni vos photos tant que vous ne me les avez pas confiés.",
  },
  {
    step: 2,
    title: "Vous la regardez",
    duration: "Sans engagement",
    description:
      "Vous recevez un lien par e-mail. Vous ouvrez la maquette sur votre téléphone, vous la montrez autour de vous. Si elle ne vous plaît pas, vous ne répondez pas, et c'est tout.",
  },
  {
    step: 3,
    title: "Vous commandez en ligne",
    duration: "Quelques minutes",
    description:
      "Le bouton Commander est sur la maquette. Vous lisez les conditions, vous les acceptez, vous payez par carte. Pas de rendez-vous, pas de papier à renvoyer.",
  },
  {
    step: 4,
    title: "Votre site est en ligne",
    duration: `Sous ${OFFER.goLiveDays} jours`,
    description:
      "J'enregistre le nom de domaine à votre nom, j'intègre vos textes et vos photos, je remets votre fiche Google au propre. Ensuite, un message suffit pour chaque modification.",
  },
]
