import { NextRequest, NextResponse } from "next/server"

import { parseOrderRef, type OrderErrorCode } from "@/lib/order"
import { createCheckoutSession, readStripeConfig } from "@/lib/stripe"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const SEE_OTHER = 303

const backToOrder = (
  req: NextRequest,
  error: OrderErrorCode,
  orderRef: string | null,
): NextResponse => {
  const url = new URL("/commander", req.nextUrl.origin)
  if (orderRef) url.searchParams.set("ref", orderRef)
  url.searchParams.set("erreur", error)
  return NextResponse.redirect(url, SEE_OTHER)
}

/**
 * Reçoit le formulaire de /commander (POST HTML classique, sans JavaScript),
 * horodate l'acceptation des CGV côté serveur et redirige vers Stripe.
 */
/**
 * Vrai si le formulaire vient d'une page de ce site. Les navigateurs joignent
 * l'en-tête Origin à tout POST de formulaire : un site tiers ne peut donc pas
 * faire enregistrer une acceptation des CGV à la place du visiteur.
 */
const isSameOrigin = (req: NextRequest): boolean => {
  const origin = req.headers.get("origin")
  if (origin === null) return req.headers.get("sec-fetch-site") === "same-origin"
  try {
    return new URL(origin).host === req.headers.get("host")
  } catch {
    return false
  }
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  if (!isSameOrigin(req)) return backToOrder(req, "ref", null)

  let form: FormData
  try {
    form = await req.formData()
  } catch {
    return backToOrder(req, "ref", null)
  }

  const orderRef = parseOrderRef(form.get("ref"))
  if (!orderRef) return backToOrder(req, "ref", null)
  if (form.get("cgv") !== "oui") return backToOrder(req, "cgv", orderRef)

  const config = readStripeConfig()
  if (!config.ok) {
    console.error(`Checkout : configuration Stripe refusée (${config.reason})`)
    return backToOrder(req, "indisponible", orderRef)
  }

  try {
    const checkoutUrl = await createCheckoutSession({
      secretKey: config.secretKey,
      orderRef,
      acceptedAt: new Date().toISOString(),
      siteUrl: req.nextUrl.origin,
    })
    return NextResponse.redirect(checkoutUrl, SEE_OTHER)
  } catch (error) {
    console.error("Checkout : création de session impossible", error)
    return backToOrder(req, "paiement", orderRef)
  }
}
