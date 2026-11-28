import type { Metadata } from "next"
import Link from "next/link"
import type { ReactNode } from "react"

import Nav from "@/components/layout/Nav"
import Footer from "@/components/layout/Footer"
import ObfuscatedEmail from "@/components/ui/ObfuscatedEmail"
import { OFFER, OFFER_INCLUSIONS } from "@/lib/content/offer"

export const metadata: Metadata = {
  title: "Conditions Générales de Vente",
  description:
    "Conditions Générales de Vente de Nowakowski Web : offre Site prêt, prix, engagement, paiement en ligne, nom de domaine, résiliation et droit applicable.",
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: "https://nowakowski-web.fr/cgv",
  },
}

const linkClasses =
  "text-fg underline decoration-fg-subtle underline-offset-4 transition-colors hover:text-brand hover:decoration-brand"

const Strong = ({ children }: { children: ReactNode }) => (
  <span className="font-semibold text-fg">{children}</span>
)

type CgvSection = {
  title: string
  content: ReactNode
}

const SECTIONS: CgvSection[] = [
  {
    title: "Objet et champ d'application",
    content: (
      <>
        <p>
          Les présentes CGV définissent les conditions dans lesquelles le
          Prestataire fournit au Client l&apos;offre « {OFFER.name} » :
          création, mise en ligne, hébergement et maintenance d&apos;un site
          vitrine. Toute commande implique l&apos;acceptation sans réserve des
          présentes conditions, dans leur version {OFFER.termsVersion}.
        </p>
        <p>
          L&apos;offre est réservée aux professionnels, qui commandent pour les
          besoins de leur activité.
        </p>
        <p>
          Les contrats conclus avant l&apos;entrée en vigueur de la présente
          version restent régis par les conditions acceptées à leur signature.
        </p>
      </>
    ),
  },
  {
    title: `Contenu de l'offre « ${OFFER.name} »`,
    content: (
      <>
        <p>L&apos;offre comprend :</p>
        <ul className="ml-6 list-disc space-y-2">
          {OFFER_INCLUSIONS.map((inclusion) => (
            <li key={inclusion.title}>{inclusion.title}</li>
          ))}
        </ul>
        <p>
          L&apos;offre ne comprend pas : l&apos;hébergement d&apos;adresses
          e-mail, la vente en ligne, la prise de rendez-vous, la rédaction
          régulière d&apos;articles, ni aucun développement sur mesure. Ces
          prestations peuvent faire l&apos;objet d&apos;un devis séparé.
        </p>
      </>
    ),
  },
  {
    title: "Maquette préalable",
    content: (
      <>
        <p>
          Avant toute commande, le Prestataire peut préparer une maquette du
          site à partir des informations que l&apos;entreprise du Client rend
          publiques (nom, activité, commune). La maquette n&apos;utilise ni le
          logo ni les photographies du Client sans son accord.
        </p>
        <p>
          La consultation de la maquette est gratuite et n&apos;engage à rien.
        </p>
      </>
    ),
  },
  {
    title: "Commande",
    content: (
      <>
        <p>
          La commande se passe en ligne, depuis la page de commande accessible
          par la maquette. Le Client y consulte le récapitulatif de l&apos;offre
          et son prix, accepte les présentes CGV en cochant la case prévue à
          cet effet, puis procède au paiement.
        </p>
        <p>
          La date et l&apos;heure de l&apos;acceptation des CGV, ainsi que leur
          version, sont enregistrées avec la commande. La commande est ferme
          et définitive à la validation du paiement.
        </p>
        <p>
          La vente se fait entièrement en ligne. Aucun appel téléphonique ni
          rendez-vous n&apos;est nécessaire : tous les échanges entre le Client
          et le Prestataire se font par écrit (e-mail, formulaire du site ou
          messagerie WhatsApp).
        </p>
      </>
    ),
  },
  {
    title: "Prix et paiement",
    content: (
      <>
        <p>
          Le prix de l&apos;offre est de{" "}
          <Strong>{OFFER.setupPrice} € pour la mise en ligne</Strong>, payés une
          fois à la commande, puis de{" "}
          <Strong>{OFFER.monthlyPrice} € par mois</Strong>, la première
          mensualité étant prélevée {OFFER.firstMonthlyChargeAfterDays} jours
          après la commande.
        </p>
        <p>
          Les prix sont indiqués en euros.{" "}
          <Strong>TVA non applicable, art. 293 B du CGI</Strong> : le
          Prestataire exerce en tant qu&apos;entrepreneur individuel (EI)
          bénéficiant de la franchise en base de TVA. Le statut complet figure
          dans les{" "}
          <Link href="/mentions-legales" className={linkClasses}>
            mentions légales
          </Link>
          .
        </p>
        <p>
          Le paiement s&apos;effectue par carte bancaire, par
          l&apos;intermédiaire du prestataire de paiement Stripe. Le
          Prestataire n&apos;a jamais accès au numéro de carte du Client.
        </p>
        <p>
          Tout retard de paiement entraîne l&apos;application de pénalités de
          retard au taux légal en vigueur, ainsi qu&apos;une indemnité
          forfaitaire pour frais de recouvrement de 40 €, conformément à
          l&apos;article L441-10 du Code de commerce.
        </p>
      </>
    ),
  },
  {
    title: "Durée et engagement",
    content: (
      <>
        <p>
          L&apos;abonnement est conclu pour une durée initiale de{" "}
          <Strong>{OFFER.commitmentMonths} mois</Strong> à compter de la
          commande. Il se poursuit ensuite de mois en mois, sans nouvel
          engagement de durée.
        </p>
        <p>
          Passé la durée initiale, le Client peut résilier à tout moment, sans
          frais, par simple message écrit (e-mail ou WhatsApp). La résiliation
          prend effet à la fin du mois déjà payé.
        </p>
      </>
    ),
  },
  {
    title: "Mise en ligne",
    content: (
      <>
        <p>
          Le site est mis en ligne dans un délai de {OFFER.goLiveDays} jours à
          compter de la commande. Ce délai suppose que le Client ait transmis
          les informations nécessaires à l&apos;enregistrement du nom de
          domaine.
        </p>
        <p>
          Les textes et photographies du Client sont intégrés au fur et à
          mesure de leur transmission. Un retard imputable au Client prolonge
          d&apos;autant le délai.
        </p>
      </>
    ),
  },
  {
    title: "Nom de domaine",
    content: (
      <p>
        Le nom de domaine est enregistré au nom du Client, qui en est le seul
        titulaire. Son coût d&apos;enregistrement et de renouvellement est
        compris dans l&apos;abonnement tant que celui-ci est en cours. À la fin
        de l&apos;abonnement, le Client conserve son nom de domaine et en
        assume le renouvellement.
      </p>
    ),
  },
  {
    title: "Modifications et maintenance",
    content: (
      <>
        <p>
          Pendant l&apos;abonnement, le Client demande ses modifications de
          contenu (textes, horaires, tarifs, photographies, prestations) par
          simple message écrit (e-mail, formulaire du site ou WhatsApp). Le
          Prestataire les met en ligne dans un délai raisonnable, en règle
          générale sous 48 heures ouvrées.
        </p>
        <p>
          La maintenance comprend l&apos;hébergement, les sauvegardes, les
          mises à jour de sécurité et les correctifs techniques. L&apos;ajout
          de pages, de fonctions nouvelles ou une refonte graphique font
          l&apos;objet d&apos;un devis.
        </p>
      </>
    ),
  },
  {
    title: "Référencement et résultats",
    content: (
      <p>
        Le Prestataire est tenu à une obligation de moyens. Il livre un site
        techniquement soigné et remet au propre la fiche d&apos;établissement
        Google du Client, qui reste sur le compte du Client. Il ne garantit ni
        une position dans les moteurs de recherche, ni un volume de visites,
        ni un chiffre d&apos;affaires.
      </p>
    ),
  },
  {
    title: "Obligations du Client",
    content: (
      <>
        <p>
          Après la commande, le Client transmet par écrit : les informations
          nécessaires à l&apos;enregistrement du nom de domaine (identité et
          adresse de l&apos;entreprise), ses textes et photographies s&apos;il
          souhaite remplacer ceux de la maquette, son logo s&apos;il en a un,
          et un accès à sa fiche d&apos;établissement Google pour sa remise au
          propre. Il fournit des informations exactes, dans des délais
          raisonnables.
        </p>
        <p>
          Le Client garantit qu&apos;il dispose des droits d&apos;exploitation
          sur les éléments transmis (textes, photographies, logo) et qu&apos;ils
          ne portent pas atteinte aux droits de tiers. Il est seul responsable
          du contenu publié sur son site.
        </p>
      </>
    ),
  },
  {
    title: "Propriété et export du site",
    content: (
      <>
        <p>
          Pendant l&apos;abonnement, le Client dispose d&apos;un droit
          d&apos;usage exclusif sur son site. Les contenus qu&apos;il a fournis
          restent sa propriété.
        </p>
        <p>
          À la fin de l&apos;abonnement, quelle qu&apos;en soit la cause, le
          Prestataire transmet au Client, sous 30 jours et sans frais,
          l&apos;ensemble des fichiers du site, que le Client peut héberger
          ailleurs. Les bibliothèques, polices et icônes tierces restent
          soumises à leurs licences respectives.
        </p>
      </>
    ),
  },
  {
    title: "Suspension et résiliation pour manquement",
    content: (
      <p>
        En cas d&apos;impayé ou de manquement grave de l&apos;une des parties,
        l&apos;autre peut résilier le contrat après une mise en demeure restée
        sans effet pendant trente (30) jours. En cas d&apos;impayé, le
        Prestataire peut suspendre le site passé ce délai. Les fichiers du
        site et le nom de domaine restent acquis au Client.
      </p>
    ),
  },
  {
    title: "Rétractation",
    content: (
      <p>
        Le Client commande en qualité de professionnel, à distance et pour les
        besoins de son activité. Le droit de rétractation que le Code de la
        consommation réserve aux consommateurs ne s&apos;applique pas à la
        commande, sous réserve des cas prévus à l&apos;article L221-3 du même
        code.
      </p>
    ),
  },
  {
    title: "Responsabilité",
    content: (
      <>
        <p>
          La responsabilité du Prestataire ne saurait être engagée en cas de
          force majeure, de défaillance des réseaux, d&apos;interruption du
          service d&apos;un hébergeur ou d&apos;un prestataire tiers, ou de
          mauvaise utilisation du site par le Client.
        </p>
        <p>
          En tout état de cause, elle est plafonnée au montant effectivement
          perçu au titre du contrat au cours des douze (12) derniers mois.
        </p>
      </>
    ),
  },
  {
    title: "Données personnelles",
    content: (
      <p>
        Le traitement des données personnelles est décrit dans la{" "}
        <Link href="/politique-confidentialite" className={linkClasses}>
          politique de confidentialité
        </Link>
        .
      </p>
    ),
  },
  {
    title: "Médiation de la consommation",
    content: (
      <>
        <p>
          Si un Client a contracté en qualité de consommateur, il peut recourir
          gratuitement à un médiateur de la consommation en cas de litige non
          résolu à l&apos;amiable, conformément aux articles L611-1 et suivants
          du Code de la consommation. Le Prestataire a désigné :
        </p>
        <p>
          <Strong>
            CM2C, Centre de Médiation de la Consommation de Conciliateurs de
            Justice
          </Strong>
          <br />
          14 rue Saint-Jean, 75017 Paris
          <br />
          <a
            href="https://www.cm2c.net"
            target="_blank"
            rel="noreferrer noopener"
            className={linkClasses}
          >
            www.cm2c.net
          </a>
        </p>
      </>
    ),
  },
  {
    title: "Litiges et droit applicable",
    content: (
      <p>
        Les présentes CGV sont régies par le droit français. En cas de litige,
        et après tentative de résolution amiable, le tribunal compétent est
        celui du ressort du siège du Prestataire pour les Clients
        professionnels.
      </p>
    ),
  },
  {
    title: "Contact",
    content: (
      <p>
        Pour toute question relative aux présentes CGV, par écrit :{" "}
        <ObfuscatedEmail
          className="text-fg transition-colors hover:text-brand"
          label="loïc[at]nowakowski-web.fr"
        />
        .
      </p>
    ),
  },
]

const CgvPage = () => (
  <>
    <Nav />
    <main id="main-content" className="py-12 md:py-16">
      <div className="container max-w-3xl">
        <header className="mb-10">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Informations légales
          </p>
          <h1 className="font-display text-4xl font-extrabold tracking-tight md:text-5xl">
            Conditions Générales de Vente
          </h1>
          <p className="mt-4 text-base leading-relaxed text-fg-muted">
            Les présentes Conditions Générales de Vente (CGV) régissent les
            relations contractuelles entre Loïc Nowakowski, exerçant sous
            l&apos;enseigne « Nowakowski Web » (ci-après « le Prestataire »),
            et tout professionnel qui commande ses services (ci-après « le
            Client »).
          </p>
          <p className="mt-3 text-sm text-fg-subtle">
            Version {OFFER.termsVersion}, mise à jour en{" "}
            {OFFER.termsUpdatedLabel}.
          </p>
        </header>

        <article className="space-y-10 text-base leading-relaxed text-fg-muted">
          {SECTIONS.map((section, index) => (
            <section key={section.title}>
              <h2 className="font-display text-2xl font-bold tracking-tight text-fg md:text-3xl">
                {index + 1}. {section.title}
              </h2>
              <div className="mt-4 space-y-4">{section.content}</div>
            </section>
          ))}
        </article>
      </div>
    </main>
    <Footer />
  </>
)

export default CgvPage
