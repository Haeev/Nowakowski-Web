import redirects from "./blog-redirects.json"

/**
 * Articles fusionnés : leur adresse redirige (voir next.config.mjs, qui lit le
 * même fichier JSON). Tant qu'ils ne sont pas dépubliés dans Sanity, ils sont
 * écartés du plan du site, de l'index du blog et des pages générées.
 */
const REDIRECTED_BLOG_SLUGS: ReadonlySet<string> = new Set([
  ...Object.keys(redirects.merged),
  ...Object.keys(redirects.trades),
])

export const isRedirectedBlogSlug = (slug: string): boolean =>
  REDIRECTED_BLOG_SLUGS.has(slug)
