/**
 * Étude de cas Wardogs France. Chiffres fournis par Loïc Nowakowski,
 * relevés dans Google Search Console le 28 novembre 2026 (28 derniers jours).
 * À mettre à jour à la main : aucune donnée n'est récupérée automatiquement.
 */
export const WARDOGS = {
  slug: "wardogs-france",
  name: "Wardogs France",
  url: "https://wardogsfrance.fr",
  displayUrl: "wardogsfrance.fr",
  screenshot: "/realisations/wardogs-france.jpg",
  measuredOn: "28 novembre 2026",
  measuredOnIso: "2026-11-28",
  periodLabel: "28 jours",
  summary:
    "Un site communautaire que j'ai construit et que je fais tourner : paiements en ligne, espace d'administration et robots Discord.",
  stats: [
    { value: "42\u00a0000", label: "affichages dans Google" },
    { value: "1\u00a0579", label: "clics depuis Google" },
    { value: "6,4", label: "position moyenne" },
  ],
} as const

export const WARDOGS_PATH = `/realisations/${WARDOGS.slug}`
