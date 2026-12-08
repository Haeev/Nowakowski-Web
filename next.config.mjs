import { readFileSync } from "node:fs"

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

// Articles de blog fusionnés : liste transmise par la session seo le 28/11/2026,
// tenue dans lib/content/blog-redirects.json (lue aussi par le plan du site).
// « trades » : cinq articles par métier, à vider si Loïc choisit de les garder.
const blogRedirects = JSON.parse(
  readFileSync(new URL("./lib/content/blog-redirects.json", import.meta.url), "utf8"),
)
const BLOG_REDIRECTS = Object.entries({
  ...blogRedirects.merged,
  ...blogRedirects.trades,
})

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
      ...BLOG_REDIRECTS.map(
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
      {
        // L'adresse de commande porte le jeton ?ref : elle n'est transmise à
        // aucune page suivante (CGV, Stripe), donc à aucun outil de mesure.
        source: "/commander/:path*",
        headers: [{ key: "Referrer-Policy", value: "no-referrer" }],
      },
    ]
  },
}

export default nextConfig
