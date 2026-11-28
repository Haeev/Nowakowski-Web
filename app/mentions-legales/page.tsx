import type { Metadata } from "next"
import Link from "next/link"

import Nav from "@/components/layout/Nav"
import Footer from "@/components/layout/Footer"
import ObfuscatedEmail from "@/components/ui/ObfuscatedEmail"

export const metadata: Metadata = {
  title: "Mentions légales",
  description:
    "Mentions légales du site Nowakowski Web : éditeur, hébergeur, propriété intellectuelle et coordonnées.",
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: "https://nowakowski-web.fr/mentions-legales",
  },
}

const MentionsLegalesPage = () => (
  <>
    <Nav />
    <main id="main-content" className="py-12 md:py-16">
      <div className="container max-w-3xl">
        <header className="mb-10">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Informations légales
          </p>
          <h1 className="font-display text-4xl font-extrabold tracking-tight md:text-5xl">
            Mentions légales
          </h1>
          <p className="mt-4 text-base leading-relaxed text-fg-muted">
            Conformément aux dispositions des articles 6-III et 19 de la loi
            n° 2004-575 du 21 juin 2004 pour la Confiance dans l&apos;économie
            numérique, dite L.C.E.N., voici les informations relatives à
            l&apos;édition du site nowakowski-web.fr.
          </p>
        </header>

        <article className="space-y-10 text-base leading-relaxed text-fg-muted">
          <section>
            <h2 className="font-display text-2xl font-bold tracking-tight text-fg md:text-3xl">
              1. Éditeur du site
            </h2>
            <div className="mt-4 space-y-2">
              <p>
                <span className="font-semibold text-fg">Loïc Nowakowski</span>
                , exerçant sous l&apos;enseigne Nowakowski Web (nom commercial
                : Nowakowski Services).
              </p>
              <p>
                Statut juridique :{" "}
                <span className="text-fg">Entrepreneur individuel (EI)</span>.
              </p>
              <p>
                Adresse : Stiring-Wendel, Moselle (57), France.
              </p>
              <p>
                Téléphone :{" "}
                <a
                  href="tel:+33652769372"
                  className="text-fg transition-colors hover:text-brand"
                >
                  06 52 76 93 72
                </a>
                .
              </p>
              <p>
                Email :{" "}
                <ObfuscatedEmail
                  className="text-fg transition-colors hover:text-brand"
                  label="loïc[at]nowakowski-web.fr"
                />
                .
              </p>
              <p>
                SIRET :{" "}
                <span className="text-fg">992 888 347 000 18</span>.
              </p>
              <p>
                RCS / RM : Non applicable, activité libérale non
                réglementée, immatriculée au Registre National des
                Entreprises (RNE).
              </p>
              <p>
                TVA :{" "}
                <span className="text-fg">
                  TVA non applicable, art. 293 B du CGI
                </span>
                .
              </p>
              <p>
                Directeur de la publication : Loïc Nowakowski.
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold tracking-tight text-fg md:text-3xl">
              2. Hébergement
            </h2>
            <div className="mt-4 space-y-4">
              <p>Site hébergé par :</p>
              <p>
                <span className="font-semibold text-fg">Vercel Inc.</span>
                <br />
                440 N Barranca Ave #4133
                <br />
                Covina, CA 91723
                <br />
                États-Unis
              </p>
              <p>
                Infrastructure utilisée : région européenne (Francfort,
                Allemagne).
              </p>
              <p>
                Site web :{" "}
                <a
                  href="https://vercel.com"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-fg underline decoration-fg-subtle underline-offset-4 transition-colors hover:text-brand hover:decoration-brand"
                >
                  vercel.com
                </a>
                .
              </p>

              <p className="pt-2">
                Domaine et boîtes mail gérés par :
              </p>
              <p>
                <span className="font-semibold text-fg">OVH SAS</span>
                <br />
                2 rue Kellermann
                <br />
                59100 Roubaix, France
                <br />
                RCS Lille Métropole 424 761 419
              </p>

              <p className="pt-2">Paiement en ligne des commandes :</p>
              <p>
                <span className="font-semibold text-fg">
                  Stripe Payments Europe, Limited
                </span>
                , 1 Grand Canal Street Lower, Grand Canal Dock, Dublin, Irlande.
              </p>

              <p className="pt-2">Service d&apos;envoi d&apos;emails :</p>
              <p>
                <span className="font-semibold text-fg">Resend Inc.</span>
                , infrastructure Union Européenne.
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold tracking-tight text-fg md:text-3xl">
              3. Propriété intellectuelle
            </h2>
            <div className="mt-4 space-y-4">
              <p>
                L&apos;ensemble des éléments composant le site
                nowakowski-web.fr (textes, images, illustrations, logo,
                identité visuelle, code source, structure, mise en page) est
                la propriété exclusive de Loïc Nowakowski, sauf mentions
                spécifiques contraires (icônes, polices et bibliothèques
                tierces utilisées sous licence libre).
              </p>
              <p>
                Toute reproduction, représentation, modification, publication
                ou adaptation, totale ou partielle, des éléments du site,
                quel que soit le moyen ou le procédé utilisé, est interdite
                sans autorisation écrite préalable. Toute exploitation non
                autorisée du site ou de l&apos;un quelconque de ses éléments
                est susceptible d&apos;engager la responsabilité civile et
                pénale de son auteur.
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold tracking-tight text-fg md:text-3xl">
              4. Données personnelles
            </h2>
            <div className="mt-4 space-y-4">
              <p>
                Le traitement des données personnelles collectées via le site
                (notamment via le formulaire de contact) est détaillé dans
                notre{" "}
                <Link
                  href="/politique-confidentialite"
                  className="text-fg underline decoration-fg-subtle underline-offset-4 transition-colors hover:text-brand hover:decoration-brand"
                >
                  politique de confidentialité
                </Link>
                .
              </p>
              <p>
                Conformément au Règlement Général sur la Protection des
                Données (RGPD) et à la loi Informatique et Libertés, vous
                disposez d&apos;un droit d&apos;accès, de rectification, de
                suppression, d&apos;opposition et de portabilité sur vos
                données.
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold tracking-tight text-fg md:text-3xl">
              5. Cookies et mesure d&apos;audience
            </h2>
            <div className="mt-4 space-y-4">
              <p>
                Le site utilise plusieurs outils de mesure d&apos;audience,
                avec des niveaux de confidentialité différents :
              </p>
              <h3 className="font-display text-lg font-semibold text-fg">
                Plausible Analytics
              </h3>
              <p>
                <span className="font-semibold text-fg">Plausible Analytics</span>
                {" "}mesure l&apos;audience de manière anonyme et agrégée.{" "}
                <span className="font-semibold text-fg">
                  Il ne dépose aucun cookie
                </span>
                {" "}et ne collecte aucune donnée personnelle identifiable
                (pas d&apos;adresse IP stockée, pas de fingerprinting, pas de
                suivi inter-sites). Aucun consentement n&apos;est requis pour
                cet outil.
              </p>
              <h3 className="font-display text-lg font-semibold text-fg">
                Google Analytics 4 et Google Tag Manager
              </h3>
              <p>
                Le site utilise également{" "}
                <span className="font-semibold text-fg">
                  Google Analytics 4
                </span>
                {" "}et{" "}
                <span className="font-semibold text-fg">
                  Google Tag Manager
                </span>
                {" "}pour analyser la fréquentation et améliorer le site.
                Ces outils peuvent déposer des cookies de mesure
                (notamment <span className="font-semibold text-fg">_ga</span>
                ) uniquement si vous les acceptez via le bandeau de
                consentement affiché lors de votre première visite.
              </p>
              <p>
                Vous pouvez à tout moment accepter ou refuser ces cookies.
                Pour en savoir plus, consultez la{" "}
                <Link
                  href="/politique-confidentialite"
                  className="text-fg underline decoration-fg-subtle underline-offset-4 transition-colors hover:text-brand hover:decoration-brand"
                >
                  politique de confidentialité
                </Link>
                .
              </p>
              <p>
                Le site peut également utiliser des cookies ou stockages
                techniques strictement nécessaires à son bon fonctionnement
                (préférence de thème clair/sombre par exemple). Ces
                éléments, dispensés de consentement, ne permettent pas de
                vous identifier.
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold tracking-tight text-fg md:text-3xl">
              6. Contact
            </h2>
            <div className="mt-4 space-y-2">
              <p>
                Pour toute question relative aux présentes mentions légales,
                vous pouvez me contacter par email à{" "}
                <ObfuscatedEmail
                  className="text-fg transition-colors hover:text-brand"
                  label="loïc[at]nowakowski-web.fr"
                />{" "}
                ou par téléphone au{" "}
                <a
                  href="tel:+33652769372"
                  className="text-fg transition-colors hover:text-brand"
                >
                  06 52 76 93 72
                </a>
                .
              </p>
            </div>
          </section>
        </article>

        <footer className="mt-16 border-t border-border pt-8">
          <p className="text-sm text-fg-subtle">
            Dernière mise à jour : décembre 2026.
          </p>
        </footer>
      </div>
    </main>
    <Footer />
  </>
)

export default MentionsLegalesPage
