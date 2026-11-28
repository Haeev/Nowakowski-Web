/** @type {import('next').NextConfig} */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
]

// Articles de blog fusionnés : liste transmise par la session seo le 28/11/2026.
// À mettre en ligne AVANT de dépublier les articles dans Sanity.
const BLOG_REDIRECTS = [
  ["prix-site-vitrine-artisan-moselle", "/blog/combien-coute-un-site-internet"],
  ["site-internet-pas-cher", "/blog/combien-coute-un-site-internet"],
  ["maintenance-site-internet-artisan-moselle", "/blog/combien-coute-un-site-internet"],
  ["refonte-site-internet-artisan-quand", "/blog/refonte-site-internet-prix"],
  ["site-one-page-artisan-moselle", "/blog/qu-est-ce-qu-un-site-vitrine"],
  ["combien-de-pages-site-artisan-moselle", "/blog/qu-est-ce-qu-un-site-vitrine"],
  ["site-internet-chauffagiste-moselle", "/blog/site-internet-plombier"],
  ["erreurs-referencement-local-artisan-moselle", "/blog/referencement-local-artisan-moselle"],
  ["combien-de-temps-referencement-google-artisan-moselle", "/blog/referencement-local-artisan-moselle"],
  ["zone-intervention-communes-site-artisan-moselle", "/blog/referencement-local-artisan-moselle"],
  ["un-site-plusieurs-communes-artisan-moselle", "/blog/referencement-local-artisan-moselle"],
  ["google-search-console-artisan-moselle", "/blog/referencement-local-artisan-moselle"],
  ["visibilite-chatgpt-ia-artisan-moselle", "/blog/referencement-local-artisan-moselle"],
  ["avis-google-artisan-moselle", "/blog/fiche-google-business-artisan-forbach-moselle"],
  ["repondre-avis-negatif-google-artisan-moselle", "/blog/fiche-google-business-artisan-forbach-moselle"],
  ["bouche-a-oreille-numerique-artisan-moselle", "/blog/fiche-google-business-artisan-forbach-moselle"],
  ["creation-site-internet-metz", "/creation-site-internet-metz"],
  ["creation-site-internet-thionville", "/creation-site-internet-metz"],
]

// Cinq articles par métier du bâtiment : à retirer de cette liste si Loïc
// choisit de les garder (décision 2 du rapport seo, option B).
const BLOG_TRADE_REDIRECTS = [
  "site-internet-couvreur-moselle",
  "site-internet-macon-moselle",
  "site-internet-menuisier-moselle",
  "site-internet-peintre-moselle",
  "site-internet-carreleur-moselle",
].map((slug) => [slug, "/blog/site-web-artisan-moselle-2026"])

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.nowakowski-web.fr" }],
        destination: "https://nowakowski-web.fr/:path*",
        permanent: true,
      },
      {
        source: "/creation-site-internet/:slug",
        destination: "/creation-site-internet-:slug",
        permanent: true,
      },
      {
        source: "/blog/site-internet-plombier-moselle",
        destination: "/blog/site-internet-plombier",
        permanent: true,
      },
      {
        source: "/blog/site-web-artisan-moselle-tarif",
        destination: "/blog/combien-coute-un-site-internet",
        permanent: true,
      },
      ...[...BLOG_REDIRECTS, ...BLOG_TRADE_REDIRECTS].map(
        ([slug, destination]) => ({
          source: `/blog/${slug}`,
          destination,
          permanent: true,
        }),
      ),
    ]
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: "/images/**",
      },
      {
        protocol: "https",
        hostname: "api.microlink.io",
      },
    ],
  },
  async rewrites() {
    const privateClientPaths = ["olivia", "bocreno", "braun"]

    return [
      {
        source: "/creation-site-internet-:slug",
        destination: "/creation-site-internet/:slug",
      },
      ...privateClientPaths.map((slug) => ({
        source: `/${slug}`,
        destination: `/${slug}/index.html`,
      })),
    ]
  },
  async headers() {
    const privateNoIndex = {
      key: "X-Robots-Tag",
      value: "noindex, nofollow, noarchive, nosnippet, noimageindex",
    }
    const privateClientPaths = ["olivia", "bocreno", "braun"]
    const privateHeaders = privateClientPaths.flatMap((slug) => [
      {
        source: `/${slug}`,
        headers: [...securityHeaders, privateNoIndex],
      },
      {
        source: `/${slug}/:path*`,
        headers: [...securityHeaders, privateNoIndex],
      },
    ])

    return [
      ...privateHeaders,
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ]
  },
}

export default nextConfig
