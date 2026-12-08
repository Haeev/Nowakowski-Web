import type { MetadataRoute } from "next"

import { getAllArticlesSafe } from "@/sanity/lib/fetch-articles-safe"
import { getAllLocalPageSlugs, getLocalPagePath } from "@/lib/content/local-pages"
import { getAllRealisations } from "@/lib/realisations"
import { WARDOGS, WARDOGS_PATH } from "@/lib/content/wardogs"
import { siteConfig } from "@/lib/site-config"

export const revalidate = 3600

const SITE_URL = siteConfig.productionUrl

/** Date de la dernière révision des pages fixes : à changer quand leur contenu change. */
const STATIC_PAGES_UPDATED = new Date("2026-11-28")

const safeDate = (value?: string) => {
  if (!value) return new Date()
  const d = new Date(value)
  return Number.isNaN(d.getTime()) ? new Date() : d
}

const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
  const articles = await getAllArticlesSafe()

  const articleEntries: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${SITE_URL}/blog/${article.slug}`,
    lastModified: safeDate(article._updatedAt ?? article.publishedAt),
    changeFrequency: "monthly",
    priority: 0.7,
  }))

  const localPageEntries: MetadataRoute.Sitemap = getAllLocalPageSlugs().map(
    (slug) => ({
      url: `${SITE_URL}${getLocalPagePath(slug)}`,
      lastModified: STATIC_PAGES_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    }),
  )

  const realisationEntries: MetadataRoute.Sitemap = getAllRealisations().map(
    (realisation) => ({
      url: `${SITE_URL}/realisations/${realisation.slug}`,
      lastModified: safeDate(realisation.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    }),
  )

  return [
    {
      url: `${SITE_URL}/`,
      lastModified: STATIC_PAGES_UPDATED,
      changeFrequency: "monthly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: STATIC_PAGES_UPDATED,
      changeFrequency: "yearly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: STATIC_PAGES_UPDATED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/audit-gratuit`,
      lastModified: STATIC_PAGES_UPDATED,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/realisations`,
      lastModified: STATIC_PAGES_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}${WARDOGS_PATH}`,
      lastModified: new Date(WARDOGS.measuredOnIso),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/accessibilite`,
      lastModified: STATIC_PAGES_UPDATED,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    ...localPageEntries,
    ...realisationEntries,
    ...articleEntries,
  ]
}

export default sitemap
