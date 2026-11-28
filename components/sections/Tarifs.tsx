import Link from "next/link"
import { Check } from "lucide-react"
import { AnimatedSection, AnimatedItem, fadeUp } from "../ui/animations"
import SectionLabel from "../ui/SectionLabel"
import { OFFER, OFFER_INCLUSIONS } from "@/lib/content/offer"
import { Button, Container, Section, SectionHeading } from "../ui"

type TarifsProps = {
  /** Titre adapté aux pages locales, par exemple « à Forbach ». */
  cityLabel?: string
}

const Tarifs = ({ cityLabel }: TarifsProps) => (
  <Section id="tarifs">
    <Container>
      <AnimatedSection className="max-w-3xl">
        <AnimatedItem>
          <SectionLabel>L&apos;offre</SectionLabel>
        </AnimatedItem>
        <AnimatedItem variants={fadeUp}>
          <SectionHeading>
            {cityLabel
              ? `Un seul prix pour votre site ${cityLabel}.`
              : "Un seul prix, affiché, le même pour tous."}
          </SectionHeading>
        </AnimatedItem>
      </AnimatedSection>

      <AnimatedSection variants={fadeUp}>
        <div className="mt-10 grid gap-8 rounded-3xl border-2 border-brand/60 bg-surface p-6 md:p-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <span className="inline-flex items-center rounded-full border border-brand/40 bg-brand/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand">
              {OFFER.name}
            </span>
            <p className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="font-display text-5xl font-extrabold tracking-tight sm:text-6xl">
                {OFFER.setupPrice}&nbsp;€
              </span>
              <span className="text-base font-medium text-fg-muted">
                de mise en ligne
              </span>
            </p>
            <p className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="font-display text-3xl font-bold tracking-tight">
                puis {OFFER.monthlyPrice}&nbsp;€
              </span>
              <span className="text-base font-medium text-fg-muted">
                par mois
              </span>
            </p>
            <ul className="mt-6 space-y-2 text-sm text-fg-muted">
              <li>{OFFER.commitmentMonths} mois d&apos;engagement au plus, puis libre.</li>
              <li>Commande et paiement en ligne, par carte.</li>
              <li>TVA non applicable, art. 293 B du CGI.</li>
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href="#contact">Demander ma maquette</Button>
              <Link
                href="/cgv"
                className="text-sm font-semibold text-fg underline decoration-fg-subtle underline-offset-4 transition-colors hover:text-brand"
              >
                Lire les conditions de vente
              </Link>
            </div>
            <p className="mt-4 text-sm text-fg-muted">
              Vous avez déjà reçu votre maquette ? Le bouton Commander se trouve
              dessus.
            </p>
          </div>

          <ul className="space-y-3 self-center">
            {OFFER_INCLUSIONS.map((inclusion) => (
              <li
                key={inclusion.title}
                className="flex items-start gap-3 leading-relaxed"
              >
                <Check
                  className="mt-1 h-4 w-4 flex-shrink-0 text-brand"
                  aria-hidden
                />
                <span>{inclusion.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </AnimatedSection>

      <AnimatedSection variants={fadeUp}>
        <p className="mt-6 text-sm text-fg-muted">
          Un besoin qui dépasse le site vitrine (boutique, réservation, sur
          mesure) ?{" "}
          <Link
            href="#contact"
            className="font-semibold text-fg underline decoration-fg-subtle underline-offset-4 transition-colors hover:text-brand"
          >
            Écrivez-moi, je fais un devis.
          </Link>
        </p>
      </AnimatedSection>
    </Container>
  </Section>
)

export default Tarifs
