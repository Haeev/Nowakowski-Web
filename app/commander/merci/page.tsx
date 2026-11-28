import type { Metadata } from "next"

import Footer from "@/components/layout/Footer"
import Nav from "@/components/layout/Nav"
import { Button, WhatsAppButton } from "@/components/ui"
import { OFFER } from "@/lib/content/offer"
import { siteConfig } from "@/lib/site-config"
import { readStripeConfig, retrieveCheckoutSession } from "@/lib/stripe"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Commande enregistrée",
  robots: { index: false, follow: false },
  alternates: { canonical: `${siteConfig.productionUrl}/commander/merci` },
}

type MerciPageProps = {
  searchParams: Promise<{ session_id?: string }>
}

const MerciPage = async ({ searchParams }: MerciPageProps) => {
  const { session_id: sessionId } = await searchParams
  const stripe = readStripeConfig()
  const session =
    stripe.ok && sessionId
      ? await retrieveCheckoutSession(stripe.secretKey, sessionId)
      : null
  const paid = session?.paid === true

  return (
    <>
      <Nav />
      <main id="main-content" className="py-12 md:py-20">
        <div className="container max-w-2xl">
          {paid ? (
            <>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                Paiement reçu
              </p>
              <h1 className="font-display text-4xl font-extrabold tracking-tight md:text-5xl">
                Merci, votre commande est enregistrée.
              </h1>
              <ol className="mt-8 list-decimal space-y-3 pl-5 leading-relaxed text-fg-muted">
                <li>Stripe vous envoie le reçu par e-mail.</li>
                <li>
                  Je vous écris sous 48 heures ouvrées pour le nom de domaine, vos
                  textes et vos photos.
                </li>
                <li>
                  Votre site est en ligne sous {OFFER.goLiveDays} jours.
                </li>
              </ol>
            </>
          ) : (
            <>
              <h1 className="font-display text-4xl font-extrabold tracking-tight md:text-5xl">
                Je n&apos;ai pas pu confirmer le paiement.
              </h1>
              <p className="mt-6 leading-relaxed text-fg-muted">
                Si vous venez de payer, pas d&apos;inquiétude : vous recevrez le
                reçu de Stripe par e-mail et je vous recontacte. Sinon, rouvrez
                le lien de commande depuis votre maquette, ou écrivez-moi.
              </p>
            </>
          )}
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <WhatsAppButton variant="outline" size="lg" />
            <Button href="/" variant="outline">
              Retour à l&apos;accueil
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

export default MerciPage
