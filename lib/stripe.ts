import { OFFER } from "@/lib/content/offer"

/**
 * Module serveur uniquement (lit STRIPE_SECRET_KEY) : ne jamais l'importer
 * depuis un composant client.
 * Appels à l'API Stripe par fetch, sans SDK : deux requêtes suffisent
 * (créer une session Checkout, la relire au retour du client).
 * Paramètres vérifiés sur docs.stripe.com/api/checkout/sessions le 28/11/2026.
 */
const STRIPE_API = "https://api.stripe.com/v1"
const STRIPE_VERSION = "2026-11-18.endive"

export type StripeConfig =
  | { ok: true; secretKey: string; mode: "test" | "live" }
  | { ok: false; reason: "missing" | "live_not_allowed" }

/**
 * Tant que STRIPE_ALLOW_LIVE n'est pas « true », seule une clé de test est
 * acceptée : une clé réelle posée par erreur n'encaisse rien.
 */
export const readStripeConfig = (): StripeConfig => {
  const secretKey = process.env.STRIPE_SECRET_KEY?.trim()
  if (!secretKey) return { ok: false, reason: "missing" }
  if (secretKey.startsWith("sk_test_")) {
    return { ok: true, secretKey, mode: "test" }
  }
  if (process.env.STRIPE_ALLOW_LIVE === "true") {
    return { ok: true, secretKey, mode: "live" }
  }
  return { ok: false, reason: "live_not_allowed" }
}

type CheckoutInput = {
  secretKey: string
  orderRef: string
  acceptedAt: string
  siteUrl: string
}

const stripeHeaders = (secretKey: string): HeadersInit => ({
  Authorization: `Bearer ${secretKey}`,
  "Stripe-Version": STRIPE_VERSION,
})

const readString = (data: unknown, key: string): string | null => {
  if (typeof data !== "object" || data === null) return null
  const value = (data as Record<string, unknown>)[key]
  return typeof value === "string" ? value : null
}

/** Crée la session de paiement et renvoie l'adresse de la page Stripe. */
export const createCheckoutSession = async ({
  secretKey,
  orderRef,
  acceptedAt,
  siteUrl,
}: CheckoutInput): Promise<string> => {
  const metadata = {
    order_ref: orderRef,
    cgv_version: OFFER.termsVersion,
    cgv_accepted_at: acceptedAt,
  }

  const body = new URLSearchParams({
    mode: "subscription",
    locale: "fr",
    client_reference_id: orderRef,
    billing_address_collection: "required",
    success_url: `${siteUrl}/commander/merci?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${siteUrl}/commander?ref=${encodeURIComponent(orderRef)}`,
    "line_items[0][quantity]": "1",
    "line_items[0][price_data][currency]": "eur",
    "line_items[0][price_data][unit_amount]": String(OFFER.setupPrice * 100),
    "line_items[0][price_data][product_data][name]": `${OFFER.name} : mise en ligne`,
    "line_items[1][quantity]": "1",
    "line_items[1][price_data][currency]": "eur",
    "line_items[1][price_data][unit_amount]": String(OFFER.monthlyPrice * 100),
    "line_items[1][price_data][recurring][interval]": "month",
    "line_items[1][price_data][product_data][name]": `${OFFER.name} : abonnement mensuel`,
    // Offre réservée aux professionnels : deux champs obligatoires par défaut.
    "custom_fields[0][key]": "raisonsociale",
    "custom_fields[0][label][type]": "custom",
    "custom_fields[0][label][custom]": "Raison sociale",
    "custom_fields[0][type]": "text",
    "custom_fields[1][key]": "siret",
    "custom_fields[1][label][type]": "custom",
    "custom_fields[1][label][custom]": "SIRET (14 chiffres, sans espace)",
    "custom_fields[1][type]": "numeric",
    "custom_fields[1][numeric][minimum_length]": "14",
    "custom_fields[1][numeric][maximum_length]": "14",
    "custom_text[submit][message]": `Conditions générales de vente (version ${OFFER.termsVersion}) acceptées à l'étape précédente. Engagement de ${OFFER.commitmentMonths} mois au plus.`,
  })

  for (const [key, value] of Object.entries(metadata)) {
    body.set(`metadata[${key}]`, value)
    body.set(`subscription_data[metadata][${key}]`, value)
  }

  if (OFFER.firstMonthlyChargeAfterDays > 0) {
    body.set(
      "subscription_data[trial_period_days]",
      String(OFFER.firstMonthlyChargeAfterDays),
    )
  }

  const response = await fetch(`${STRIPE_API}/checkout/sessions`, {
    method: "POST",
    headers: stripeHeaders(secretKey),
    body,
    cache: "no-store",
  })
  const data: unknown = await response.json()
  const url = readString(data, "url")

  if (!response.ok || !url) {
    const error =
      typeof data === "object" && data !== null
        ? (data as Record<string, unknown>).error
        : null
    throw new Error(
      `Stripe a refusé la session (${response.status}) : ${readString(error, "message") ?? "réponse inattendue"}`,
    )
  }

  return url
}

export type CheckoutSummary = {
  paid: boolean
  orderRef: string | null
}

/** Relit une session au retour du client, pour confirmer ou non le paiement. */
export const retrieveCheckoutSession = async (
  secretKey: string,
  sessionId: string,
): Promise<CheckoutSummary | null> => {
  if (!/^cs_[A-Za-z0-9_]{10,200}$/.test(sessionId)) return null

  // Le client vient peut-être de payer : une panne de Stripe ne doit pas
  // lui montrer une page d'erreur, d'où le retour null plutôt qu'une exception.
  try {
    const response = await fetch(
      `${STRIPE_API}/checkout/sessions/${encodeURIComponent(sessionId)}`,
      { headers: stripeHeaders(secretKey), cache: "no-store" },
    )
    if (!response.ok) return null

    const data: unknown = await response.json()
    return {
      paid:
        readString(data, "status") === "complete" &&
        readString(data, "payment_status") === "paid",
      orderRef: readString(data, "client_reference_id"),
    }
  } catch (error) {
    console.error("Stripe : relecture de session impossible", error)
    return null
  }
}
