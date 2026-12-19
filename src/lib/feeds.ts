import { site } from "@/content/site"
import { absoluteUrl } from "@/lib/seo"

type Entry = {
  slug: string
  title: string
  summary: string
  publishedAt: string
  updatedAt?: string
  draft: boolean
}

export function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")
}

function published<T extends Entry>(entries: ReadonlyArray<T>) {
  return entries
    .filter((entry) => !entry.draft)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
}

function rfc822(date: string) {
  return new Date(`${date}T00:00:00Z`).toUTCString()
}

export function buildRss(writings: ReadonlyArray<Entry>) {
  const items = published(writings).map((entry) => {
    const url = absoluteUrl(`/writing/${entry.slug}`)
    return `    <item>
      <title>${escapeXml(entry.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escapeXml(entry.summary)}</description>
      <pubDate>${rfc822(entry.publishedAt)}</pubDate>
    </item>`
  })
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`Writing - ${site.name}`)}</title>
    <link>${absoluteUrl("/")}</link>
    <description>${escapeXml(site.description)}</description>
    <language>en</language>
    <atom:link href="${absoluteUrl("/rss.xml")}" rel="self" type="application/rss+xml"/>
${items.join("\n")}
  </channel>
</rss>
`
}

export function buildSitemap(collections: {
  writings: ReadonlyArray<Entry>
  caseStudies: ReadonlyArray<Entry>
}) {
  const urls: Array<{ loc: string; lastmod?: string }> = [
    { loc: absoluteUrl("/") },
    { loc: absoluteUrl("/resume") },
    { loc: absoluteUrl("/writing") },
    ...published(collections.caseStudies).map((entry) => ({
      loc: absoluteUrl(`/case-studies/${entry.slug}`),
      lastmod: entry.updatedAt ?? entry.publishedAt,
    })),
    ...published(collections.writings).map((entry) => ({
      loc: absoluteUrl(`/writing/${entry.slug}`),
      lastmod: entry.updatedAt ?? entry.publishedAt,
    })),
  ]
  const body = urls
    .map(({ loc, lastmod }) =>
      lastmod
        ? `  <url><loc>${loc}</loc><lastmod>${lastmod}</lastmod></url>`
        : `  <url><loc>${loc}</loc></url>`
    )
    .join("\n")
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`
}
