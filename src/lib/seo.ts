import { site } from "@/content/site"

export const siteOrigin = site.website
export const defaultOgImage = `${siteOrigin}/og.svg`

export function absoluteUrl(path: string) {
  return new URL(path, siteOrigin).toString()
}

type ArticleHeadInput = {
  slug: string
  title: string
  summary: string
  publishedAt: string
  updatedAt?: string
  image?: string
}

export function articleHead(article: ArticleHeadInput) {
  const url = absoluteUrl(`/writing/${article.slug}`)
  const title = `${article.title} - ${site.name}`
  const image = article.image ? absoluteUrl(article.image) : defaultOgImage
  return {
    meta: [
      { title },
      { name: "description", content: article.summary },
      { property: "og:title", content: article.title },
      { property: "og:description", content: article.summary },
      { property: "og:type", content: "article" },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { property: "article:published_time", content: article.publishedAt },
      ...(article.updatedAt
        ? [{ property: "article:modified_time", content: article.updatedAt }]
        : []),
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: url }],
  }
}
