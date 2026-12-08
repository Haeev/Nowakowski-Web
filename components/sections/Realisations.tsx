import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { getAllRealisations, getRealisationsByVille } from "@/lib/realisations"
import { WARDOGS, WARDOGS_PATH } from "@/lib/content/wardogs"
import { siteConfig } from "@/lib/site-config"
import {
  AnimatedSection,
  AnimatedItem,
  staggerContainer,
  fadeUp,
} from "../ui/animations"
import SectionLabel from "../ui/SectionLabel"
import RealisationCard from "../ui/RealisationCard"
import { Button, Container, Section, SectionHeading } from "../ui"

type RealisationsProps = {
  ville?: string
}

const auditHref = (url: string) =>
  `/audit-gratuit?url=${encodeURIComponent(url)}`

const Realisations = ({ ville }: RealisationsProps) => {
  const demos = ville ? getRealisationsByVille(ville) : getAllRealisations()

  return (
    <Section id="realisations" tone="surface">
      <Container>
        <AnimatedSection className="max-w-3xl">
          <AnimatedItem>
            <SectionLabel accent="red">Preuves</SectionLabel>
          </AnimatedItem>
          <AnimatedItem variants={fadeUp}>
            <SectionHeading>Ce que je peux montrer, et mesurer.</SectionHeading>
          </AnimatedItem>
          <AnimatedItem variants={fadeUp}>
            <p className="mt-6 text-lg text-fg-muted">
              Pas de témoignage inventé, pas de promesse de trafic. Un site réel
              que je fais tourner, et un outil pour vérifier vous-même.
            </p>
          </AnimatedItem>
        </AnimatedSection>

        <AnimatedSection variants={fadeUp}>
          <article className="mt-10 grid overflow-hidden rounded-3xl border border-border bg-bg lg:grid-cols-2">
            <div className="relative aspect-[16/9] lg:aspect-auto lg:min-h-[340px]">
              <Image
                src={WARDOGS.screenshot}
                alt={`Page d'accueil du site ${WARDOGS.name}`}
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover object-left-top"
              />
            </div>
            <div className="p-6 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                Étude de cas · Site réel
              </p>
              <h3 className="mt-3 font-display text-2xl font-bold tracking-tight md:text-3xl">
                {WARDOGS.name}
              </h3>
              <p className="mt-3 leading-relaxed text-fg-muted">
                {WARDOGS.summary}
              </p>
              <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {WARDOGS.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex flex-col-reverse rounded-xl border border-border bg-surface p-3"
                  >
                    <dt className="mt-1 text-xs leading-snug text-fg-muted">
                      {stat.label}
                    </dt>
                    <dd className="whitespace-nowrap font-display text-xl font-bold tracking-tight md:text-2xl">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-xs text-fg-subtle">
                Google Search Console, {WARDOGS.periodLabel}, relevé le{" "}
                {WARDOGS.measuredOn}.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-fg-muted">
                Ce que ça prouve : je sais construire un site fréquenté et le
                tenir en ligne. Ce que ça ne prouve pas : que votre site aura
                ce trafic. Un artisan local et une communauté en ligne n&apos;ont
                pas le même public.
              </p>
              <Link
                href={WARDOGS_PATH}
                className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand transition-colors hover:text-brand-red"
              >
                Lire l&apos;étude de cas
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden
                />
              </Link>
            </div>
          </article>
        </AnimatedSection>

        <AnimatedSection variants={fadeUp}>
          <div className="mt-6 rounded-3xl border border-border bg-bg p-6 md:p-8">
            <h3 className="font-display text-2xl font-bold tracking-tight">
              Comparez vous-même, avec l&apos;outil de Google.
            </h3>
            <p className="mt-3 max-w-2xl leading-relaxed text-fg-muted">
              L&apos;audit gratuit de ce site interroge PageSpeed Insights, le
              service de mesure de Google. Passez-y votre site actuel, puis
              votre maquette : mêmes critères, deux séries de notes (vitesse,
              accessibilité, bonnes pratiques). Vous voyez l&apos;écart avant de
              payer.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Button href="/audit-gratuit">Mesurer mon site actuel</Button>
              <Link
                href={auditHref(siteConfig.productionUrl)}
                className="text-sm font-semibold text-fg underline decoration-fg-subtle underline-offset-4 transition-colors hover:text-brand"
              >
                Mesurer ce site-ci
              </Link>
              <Link
                href={auditHref(WARDOGS.url)}
                className="text-sm font-semibold text-fg underline decoration-fg-subtle underline-offset-4 transition-colors hover:text-brand"
              >
                Mesurer {WARDOGS.name}
              </Link>
            </div>
          </div>
        </AnimatedSection>

        {demos.length > 0 && (
          <>
            <AnimatedSection variants={fadeUp} className="mt-12 max-w-3xl">
              <h3 className="font-display text-2xl font-bold tracking-tight">
                Sites de démonstration
              </h3>
              <p className="mt-3 text-fg-muted">
                Des entreprises fictives, pour montrer à quoi ressemble un site
                par métier. Ce ne sont pas des clients.
              </p>
            </AnimatedSection>
            <AnimatedSection
              className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
              variants={staggerContainer}
            >
              {demos.map((realisation) => (
                <AnimatedItem key={realisation.slug} variants={fadeUp}>
                  <RealisationCard realisation={realisation} />
                </AnimatedItem>
              ))}
            </AnimatedSection>
          </>
        )}
      </Container>
    </Section>
  )
}

export default Realisations
