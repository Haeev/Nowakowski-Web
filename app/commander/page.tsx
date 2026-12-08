import type { Metadata } from "next"
import Link from "next/link"
import { Check, Lock } from "lucide-react"

import Footer from "@/components/layout/Footer"
import Nav from "@/components/layout/Nav"
import { Button, WhatsAppButton } from "@/components/ui"
import { OFFER, OFFER_INCLUSIONS, OFFER_LABELS } from "@/lib/content/offer"
import { ORDER_ERRORS, parseOrderError, parseOrderRef } from "@/lib/order"
import { siteConfig } from "@/lib/site-config"
import { readStripeConfig } from "@/lib/stripe"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Commander votre site",
  description: `Commande en ligne de l'offre ${OFFER.name} : ${OFFER_LABELS.priceLine}.`,
  robots: { index: false, follow: false },
  alternates: { canonical: `${siteConfig.productionUrl}/commander` },
}

type CommanderPageProps = {
  searchParams: Promise<{ ref?: string; erreur?: string }>
}

const ORDER_QUESTIONS: { question: string; answer: string }[] = [
  {
    question: "Faut-il un appel ou un rendez-vous ?",
    answer:
      "Non. La commande se fait ici, en ligne. Ensuite, tous nos échanges se font par écrit, par e-mail ou par WhatsApp, et je réponds sous 48 heures ouvrées.",
  },
  {
    question: "Que se passe-t-il après le paiement ?",
    answer: `Stripe vous envoie le reçu par e-mail. Je vous écris sous 48 heures ouvrées, et votre site est en ligne sous ${OFFER.goLiveDays} jours.`,
  },
  {
    question: "Que dois-je fournir ?",
    answer:
      "Les informations pour enregistrer le nom de domaine à votre nom (identité et adresse de l'entreprise), vos textes et vos photos si vous voulez remplacer ceux de la maquette, votre logo si vous en avez un, et un accès à votre fiche Google. Le tout par message, à votre rythme.",
  },
  {
    question: "Comment demander une modification ?",
    answer:
      "Vous m'envoyez un message avec ce qu'il faut changer : un horaire, un tarif, une photo, une prestation. Je mets en ligne, en règle générale sous 48 heures ouvrées. C'est compris dans l'abonnement.",
  },
  {
    question: "Comment résilier ?",
    answer: `Par simple message écrit, sans frais, une fois passés les ${OFFER.commitmentMonths} premiers mois. La résiliation prend effet à la fin du mois déjà payé. Vous gardez votre nom de domaine et vous recevez les fichiers du site sous 30 jours.`,
  },
]

const linkClasses =
  "font-semibold text-fg underline decoration-fg-subtle underline-offset-4 transition-colors hover:text-brand"

const CommanderPage = async ({ searchParams }: CommanderPageProps) => {
  const params = await searchParams
  const orderRef = parseOrderRef(params.ref)
  const error = parseOrderError(params.erreur)
  const stripe = readStripeConfig()

  return (
    <>
      <Nav />
      <main id="main-content" className="py-10 md:py-16">
        <div className="container max-w-3xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Commande en ligne
          </p>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-balance md:text-5xl">
            Mettre votre site en ligne
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-fg-muted">
            Vous avez vu votre maquette. Voici ce que vous commandez, à quel
            prix, et à quelles conditions.
          </p>

          {stripe.ok && stripe.mode === "test" && (
            <p className="mt-6 rounded-xl border border-brand-red/50 bg-brand-red/10 px-4 py-3 text-sm font-semibold">
              Mode test : aucun paiement réel n&apos;est encaissé sur cette page.
            </p>
          )}

          {error && (
            <p
              role="alert"
              className="mt-6 rounded-xl border border-brand-red/60 bg-brand-red/10 px-4 py-3 text-sm font-semibold"
            >
              {ORDER_ERRORS[error]}
            </p>
          )}

          <section
            aria-labelledby="recap-heading"
            className="mt-8 rounded-3xl border border-border bg-surface p-6 md:p-8"
          >
            <h2
              id="recap-heading"
              className="font-display text-2xl font-bold tracking-tight"
            >
              {OFFER.name}
            </h2>
            <dl className="mt-5 divide-y divide-border border-y border-border">
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt>Mise en ligne, payée aujourd&apos;hui</dt>
                <dd className="whitespace-nowrap font-display text-xl font-bold">
                  {OFFER.setupPrice}&nbsp;€
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt>
                  Abonnement, à partir du{" "}
                  {OFFER.firstMonthlyChargeAfterDays}
                  <sup>e</sup> jour
                </dt>
                <dd className="whitespace-nowrap font-display text-xl font-bold">
                  {OFFER.monthlyPrice}&nbsp;€ / mois
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt>Engagement</dt>
                <dd className="font-semibold">
                  {OFFER.commitmentMonths} mois au plus
                </dd>
              </div>
            </dl>
            <p className="mt-3 text-sm text-fg-muted">
              TVA non applicable, art. 293 B du CGI. Offre réservée aux
              professionnels.
            </p>

            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {OFFER_INCLUSIONS.map((inclusion) => (
                <li
                  key={inclusion.title}
                  className="flex items-start gap-2 text-sm leading-relaxed"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand"
                    aria-hidden
                  />
                  {inclusion.title}
                </li>
              ))}
            </ul>
          </section>

          {orderRef && stripe.ok ? (
            <form
              method="post"
              action="/api/checkout"
              className="mt-8 rounded-3xl border-2 border-brand/60 bg-surface p-6 md:p-8"
            >
              <input type="hidden" name="ref" value={orderRef} />
              <div className="flex items-start gap-3">
                <input
                  id="cgv"
                  name="cgv"
                  type="checkbox"
                  value="oui"
                  required
                  className="mt-1 h-5 w-5 flex-shrink-0 accent-[#AB19F5]"
                />
                <label htmlFor="cgv" className="leading-relaxed">
                  J&apos;ai lu et j&apos;accepte les{" "}
                  <Link href="/cgv" target="_blank" className={linkClasses}>
                    conditions générales de vente
                    <span className="sr-only"> (nouvelle fenêtre)</span>
                  </Link>{" "}
                  (version {OFFER.termsVersion}), et je commande en tant que
                  professionnel.
                </label>
              </div>
              <p className="mt-3 text-sm text-fg-muted">
                La date et l&apos;heure de votre acceptation sont enregistrées
                avec votre commande.
              </p>
              <div className="mt-6">
                <Button type="submit" size="block">
                  <Lock className="h-4 w-4" aria-hidden />
                  Payer {OFFER.setupPrice}&nbsp;€ par carte
                </Button>
              </div>
              <p className="mt-3 text-center text-sm text-fg-muted">
                Paiement sur une page sécurisée Stripe. Je ne vois ni ne
                conserve votre numéro de carte.
              </p>
            </form>
          ) : (
            <section className="mt-8 rounded-3xl border border-border bg-surface p-6 md:p-8">
              <h2 className="font-display text-xl font-bold tracking-tight">
                {orderRef
                  ? "Le paiement en ligne est momentanément indisponible"
                  : "Cette page s'ouvre depuis votre maquette"}
              </h2>
              <p className="mt-3 leading-relaxed text-fg-muted">
                {orderRef
                  ? "Votre lien de commande est bon, mais le paiement ne peut pas s'ouvrir pour l'instant. Écrivez-moi, je vous réponds par écrit sous 48 heures ouvrées."
                  : "La commande se fait à partir du bouton Commander de la maquette que je vous ai envoyée. Vous n'avez pas encore de maquette, ou le lien ne fonctionne pas ? Écrivez-moi."}
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button href="/#contact">
                  {orderRef ? "M'écrire" : "Demander ma maquette"}
                </Button>
                <WhatsAppButton variant="outline" size="lg" />
              </div>
            </section>
          )}

          <section aria-labelledby="questions-heading" className="mt-10">
            <h2
              id="questions-heading"
              className="font-display text-2xl font-bold tracking-tight"
            >
              Avant de commander
            </h2>
            <dl className="mt-5 divide-y divide-border border-y border-border">
              {ORDER_QUESTIONS.map((item) => (
                <div key={item.question} className="py-4">
                  <dt className="font-semibold">{item.question}</dt>
                  <dd className="mt-1.5 leading-relaxed text-fg-muted">
                    {item.answer}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm text-fg-muted">
              Le détail figure dans les{" "}
              <Link href="/cgv" target="_blank" className={linkClasses}>
                conditions générales de vente
                <span className="sr-only"> (nouvelle fenêtre)</span>
              </Link>
              . Une autre question ? Écrivez-moi avant de payer.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}

export default CommanderPage
