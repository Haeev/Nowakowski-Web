/**
 * Jeton opaque transmis par la maquette : /commander?ref=<jeton>.
 * Le site ne sait pas le décoder, il le transmet tel quel à Stripe
 * (client_reference_id et métadonnées), où le pipeline de prospection le relit.
 */
const ORDER_REF_PATTERN = /^[A-Za-z0-9_-]{8,64}$/

export const parseOrderRef = (value: unknown): string | null => {
  if (typeof value !== "string") return null
  const trimmed = value.trim()
  return ORDER_REF_PATTERN.test(trimmed) ? trimmed : null
}

export const ORDER_ERRORS = {
  ref: "Ce lien de commande est incomplet. Rouvrez-le depuis votre maquette ou écrivez-moi.",
  cgv: "Pour commander, cochez la case d'acceptation des conditions générales de vente.",
  indisponible:
    "Le paiement en ligne n'est pas disponible pour le moment. Écrivez-moi, je vous réponds dans la journée.",
  paiement:
    "La page de paiement n'a pas pu s'ouvrir. Réessayez dans un instant ou écrivez-moi.",
} as const

export type OrderErrorCode = keyof typeof ORDER_ERRORS

export const parseOrderError = (value: unknown): OrderErrorCode | null =>
  typeof value === "string" && Object.hasOwn(ORDER_ERRORS, value)
    ? (value as OrderErrorCode)
    : null
