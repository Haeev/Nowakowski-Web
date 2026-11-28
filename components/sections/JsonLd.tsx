import { FAQ_ITEMS } from "@/lib/content/faq"
import { buildOfferJsonLd } from "@/lib/schema"
import { getEmail, siteConfig } from "@/lib/site-config"

const SITE_URL = siteConfig.productionUrl
const PHONE = siteConfig.contact.phoneRaw
const EMAIL = getEmail()

const buildJsonLd = () => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#business`,
      name: siteConfig.name,
      legalName: siteConfig.legalName,
      description:
        siteConfig.description,
      url: SITE_URL,
      telephone: PHONE,
      email: EMAIL,
      founder: { "@id": `${SITE_URL}/#loic` },
      address: {
        "@type": "PostalAddress",
        addressLocality: siteConfig.address.locality,
        addressRegion: siteConfig.address.region,
        postalCode: siteConfig.address.postalCode,
        addressCountry: siteConfig.address.country,
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: siteConfig.address.geo.latitude,
        longitude: siteConfig.address.geo.longitude,
      },
      areaServed: [
        ...siteConfig.areaServed.map((name) => ({ "@type": "City", name })),
        { "@type": "AdministrativeArea", name: "Moselle" },
        { "@type": "AdministrativeArea", name: "Grand Est" },
      ],
      serviceType: "Création de sites web",
      makesOffer: [buildOfferJsonLd()],
      knowsLanguage: ["fr", "en"],
      currenciesAccepted: "EUR",
      paymentAccepted: "Carte bancaire",
      priceRange: "€€",
      image: `${SITE_URL}/og-image.jpg`,
      sameAs: [siteConfig.social.linkedin],
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#loic`,
      name: siteConfig.founder.fullName,
      givenName: siteConfig.founder.givenName,
      familyName: siteConfig.founder.familyName,
      jobTitle: siteConfig.founder.role,
      description:
        "Indépendant basé à Stiring-Wendel (Moselle), je conçois des sites rapides et accessibles pour les artisans de Moselle-Est.",
      url: `${SITE_URL}/about`,
      image: `${SITE_URL}/og-image.jpg`,
      telephone: PHONE,
      email: EMAIL,
      address: {
        "@type": "PostalAddress",
        addressLocality: siteConfig.address.locality,
        addressRegion: siteConfig.address.region,
        postalCode: siteConfig.address.postalCode,
        addressCountry: siteConfig.address.country,
      },
      worksFor: { "@id": `${SITE_URL}/#business` },
      knowsAbout: [
        "Création de sites web",
        "Next.js",
        "React",
        "Référencement local",
        "SEO",
        "Accessibilité RGAA",
        "RGPD",
        "Hébergement web",
        "Maintenance web",
        "TailwindCSS",
      ],
      knowsLanguage: ["fr", "en"],
      sameAs: [siteConfig.social.linkedin],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: siteConfig.name,
      description:
        siteConfig.shortDescription,
      publisher: { "@id": `${SITE_URL}/#business` },
      inLanguage: "fr-FR",
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
})

const JsonLd = () => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()) }}
  />
)

export default JsonLd
