import { groq } from "next-sanity"
import type { PortableTextBlock } from "@portabletext/types"

import { client } from "./client"

export type ArticleListItem = {
  _id: string
  _updatedAt?: string
  title: string
  slug: string
  publishedAt: string
  excerpt?: string
  mainImage?: {
    asset?: { _ref: string; _type: "reference" }
    alt?: string
  }
  categories?: string[]
  readingTime?: number
  estimatedReadingTime?: number
}

export type Article = ArticleListItem & {
  body: PortableTextBlock[]
  seoTitle?: string
  seoDescription?: string
}

const articleListProjection = `
  _id,
  _updatedAt,
  title,
  "slug": slug.current,
  publishedAt,
  excerpt,
  mainImage{ asset, alt },
  categories,
  readingTime,
  "estimatedReadingTime": round(length(pt::text(body)) / 5 / 180)
`

const articleFullProjection = `
  ${articleListProjection},
  body,
  seoTitle,
  seoDescription
`

export const getAllArticles = async (): Promise<ArticleListItem[]> => {
  if (!client) return []
  const query = groq`*[_type == "article" && defined(slug.current) && defined(publishedAt) && publishedAt <= now()] | order(publishedAt desc){
    ${articleListProjection}
  }`
  return client.fetch<ArticleListItem[]>(query)
}

export const getArticleBySlug = async (
  slug: string,
): Promise<Article | null> => {
  if (!client) return null
  const query = groq`*[_type == "article" && slug.current == $slug && defined(publishedAt) && publishedAt <= now()][0]{
    ${articleFullProjection}
  }`
  return client.fetch<Article | null>(query, { slug })
}

export const getArticlesSlugs = async (): Promise<string[]> => {
  if (!client) return []
  const query = groq`*[_type == "article" && defined(slug.current) && defined(publishedAt) && publishedAt <= now()][].slug.current`
  return client.fetch<string[]>(query)
}
