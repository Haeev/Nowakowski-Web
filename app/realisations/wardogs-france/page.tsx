import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ChevronRight, ExternalLink } from "lucide-react"

import Footer from "@/components/layout/Footer"
import Nav from "@/components/layout/Nav"
import { Button } from "@/components/ui"
import FloatingContactButton from "@/components/ui/FloatingContactButton"
import { WARDOGS, WARDOGS_PATH } from "@/lib/content/wardogs"
import { SCHEMA_AUTHOR, SCHEMA_PUBLISHER, SCHEMA_SITE_URL } from "@/lib/schema"
import { siteConfig } from "@/lib/site-config"

const PAGE_URL = `${siteConfig.productionUrl}${WARDOGS_PATH}`
const TITLE = `${WARDOGS.name} : étude de cas d'un site communautaire`
const DESCRIPTION =
  "Un site communautaire construit et exploité par Nowakowski Web : paiements en ligne, espace d'administration, robots Discord. Chiffres Search Console et limites de la preuve."

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    title: `${TITLE} | ${siteConfig.name}`,
    description: DESCRIPTION,
    images: [{ url: WARDOGS.screenshot, width: 1440, height: 810 }],
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: TITLE,
      description: DESCRIPTION,
      url: PAGE_URL,
      mainEntityOfPage: { "@type": "WebPage", "@id": PAGE_URL },
      image: [`${SCHEMA_SITE_URL}${WARDOGS.screenshot}`],
      datePublished: WARDOGS.measuredOnIso,
      dateModified: WARDOGS.measuredOnIso,
      author: SCHEMA_AUTHOR,
      publisher: SCHEMA_PUBLISHER,
      inLanguage: "fr-FR",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: SCHEMA_SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "Réalisations",
          item: `${SCHEMA_SITE_URL}/realisations`,
        },
        { "@type": "ListItem", position: 3, name: WARDOGS.name, item: PAGE_URL },
      ],
    },
  ],
}

const BUILT = [
  {
    title: "Le site public",
    text: "Pages de la communauté, serveurs, classement, actualités, foire aux questions. Il se charge vite et se lit sur téléphone.",
  },
  {
    title: "Les paiements en ligne",
    text: "Les membres paient par carte, directement sur le site. Les conditions de vente et les confirmations sont gérées de bout en bout.",
  },
  {
    title: "L'espace d'administration",
    text: "Un back office pour administrer le site au quotidien, sans toucher au code.",
  },
  {
    title: "Les robots Discord",
    text: "Des programmes qui relient le site à la communauté Discord et automatisent les tâches répétitives.",
  },
]

const h2Classes =
  "font-display text-2xl font-bold tracking-tight text-fg md:text-3xl"

const WardogsCaseStudyPage = () => (
  <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
    <Nav />
    <main id="main-content">
      <article>
        <header className="container pt-10 pb-10 md:pt-16">
          <nav aria-label="Fil d'Ariane" className="mb-8 text-sm text-fg-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="transition-colors hover:text-brand">
                  Accueil
                </Link>
              </li>
              <li aria-hidden>
                <ChevronRight className="h-4 w-4" />
              </li>
              <li>
                <Link
                  href="/realisations"
                  className="transition-colors hover:text-brand"
                >
                  Réalisations
                </Link>
              </li>
              <li aria-hidden>
                <ChevronRight className="h-4 w-4" />
              </li>
              <li className="text-fg">{WARDOGS.name}</li>
            </ol>
          </nav>

          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Étude de cas · Site réel, en ligne
          </p>
          <h1 className="max-w-4xl font-display text-4xl font-extrabold tracking-tight text-balance md:text-5xl lg:text-6xl">
            {WARDOGS.name} : un site fréquenté, construit et tenu en ligne.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fg-muted">
            {WARDOGS.summary} Je le montre ici pour une raison simple : c&apos;est
            un site réel, avec de vrais visiteurs, que vous pouvez ouvrir et
            vérifier.
          </p>
          <a
            href={WARDOGS.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-brand-red"
          >
            {WARDOGS.displayUrl}
            <ExternalLink className="h-3.5 w-3.5" aria-hidden />
            <span className="sr-only">(nouvelle fenêtre)</span>
          </a>
        </header>

        <div className="container">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border bg-surface">
            <Image
              src={WARDOGS.screenshot}
              alt={`Page d'accueil du site ${WARDOGS.name}`}
              fill
              priority
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="object-cover object-top"
            />
          </div>
        </div>

        <div className="container">
          <div className="mx-auto max-w-3xl space-y-12 py-12 md:py-16">
            <section>
              <h2 className={h2Classes}>Les chiffres</h2>
              <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {WARDOGS.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex flex-col-reverse rounded-2xl border border-border bg-surface p-5"
                  >
                    <dt className="mt-1 text-sm text-fg-muted">{stat.label}</dt>
                    <dd className="font-display text-4xl font-extrabold tracking-tight">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-sm text-fg-subtle">
                Source : Google Search Console du site, sur {WARDOGS.periodLabel}
                , relevé le {WARDOGS.measuredOn}. Un affichage compte chaque
                fois que le site apparaît dans une page de résultats Google.
              </p>
            </section>

            <section>
              <h2 className={h2Classes}>Ce que j&apos;ai construit</h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {BUILT.map((item) => (
                  <li
                    key={item.title}
                    className="rounded-2xl border border-border bg-surface p-5"
                  >
                    <h3 className="font-display text-lg font-semibold">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                      {item.text}
                    </p>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className={h2Classes}>Ce que ça prouve, et ce que ça ne prouve pas</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-brand/40 bg-brand/[0.06] p-5">
                  <h3 className="font-display text-lg font-semibold">
                    Ce que ça prouve
                  </h3>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-fg-muted">
                    <li>Je sais construire un site complet, paiement compris.</li>
                    <li>Je sais le tenir en ligne quand il est fréquenté.</li>
                    <li>
                      Un site propre et rapide peut être bien placé dans Google.
                    </li>
                  </ul>
                </div>
                <div className="rounded-2xl border border-border bg-surface p-5">
                  <h3 className="font-display text-lg font-semibold">
                    Ce que ça ne prouve pas
                  </h3>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-fg-muted">
                    <li>
                      Que le site d&apos;un artisan aura ce trafic. Une communauté
                      en ligne et une entreprise locale n&apos;ont pas le même
                      public.
                    </li>
                    <li>
                      Qu&apos;une position sur Google se garantit. Elle ne se
                      garantit pas, et je ne la vends pas.
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className={h2Classes}>Vérifiez par vous-même</h2>
              <p className="mt-4 leading-relaxed text-fg-muted">
                Le site est public. Vous pouvez l&apos;ouvrir, et le faire
                mesurer par l&apos;outil de Google depuis l&apos;audit gratuit de
                ce site : vitesse, accessibilité, bonnes pratiques. C&apos;est le
                même outil que vous pouvez utiliser pour comparer votre site
                actuel et votre maquette.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button
                  href={`/audit-gratuit?url=${encodeURIComponent(WARDOGS.url)}`}
                >
                  Mesurer {WARDOGS.name}
                </Button>
                <Link
                  href="/#tarifs"
                  className="text-sm font-semibold text-fg underline decoration-fg-subtle underline-offset-4 transition-colors hover:text-brand"
                >
                  Voir l&apos;offre pour les artisans
                </Link>
              </div>
            </section>
          </div>
        </div>
      </article>
    </main>
    <Footer />
    <FloatingContactButton />
  </>
)

export default WardogsCaseStudyPage
