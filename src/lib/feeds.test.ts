// @vitest-environment jsdom
import { describe, expect, it } from "vitest"

import { buildRss, buildSitemap } from "./feeds"

const writings = [
  {
    slug: "older-post",
    title: "Older post",
    summary: "First sample.",
    publishedAt: "2026-01-02",
    draft: false,
  },
  {
    slug: "newer-post",
    title: "Tips & <tricks>",
    summary: "Second sample.",
    publishedAt: "2026-03-04",
    updatedAt: "2026-03-10",
    draft: false,
  },
  {
    slug: "secret-draft",
    title: "Draft",
    summary: "Not ready.",
    publishedAt: "2026-05-06",
    draft: true,
  },
]

const caseStudies = [
  {
    slug: "sample-study",
    title: "Sample study",
    summary: "Made up.",
    publishedAt: "2025-11-12",
    draft: false,
  },
  {
    slug: "draft-study",
    title: "Draft study",
    summary: "Made up.",
    publishedAt: "2025-12-12",
    draft: true,
  },
]

function parse(xml: string) {
  const doc = new DOMParser().parseFromString(xml, "application/xml")
  expect(doc.getElementsByTagName("parsererror")).toHaveLength(0)
  return doc
}

function texts(doc: Document, tag: string) {
  return Array.from(doc.getElementsByTagName(tag), (node) => node.textContent)
}

describe("buildRss", () => {
  it("lists published posts newest first as valid RSS", () => {
    const doc = parse(buildRss(writings))
    const items = doc.getElementsByTagName("item")

    expect(items).toHaveLength(2)
    expect(texts(doc, "link").slice(1)).toEqual([
      "https://www.krishnakumar.dev/writing/newer-post",
      "https://www.krishnakumar.dev/writing/older-post",
    ])
    expect(items[0].getElementsByTagName("title")[0].textContent).toBe(
      "Tips & <tricks>"
    )
    expect(items[0].getElementsByTagName("pubDate")[0].textContent).toBe(
      "Wed, 04 Mar 2026 00:00:00 GMT"
    )
  })

  it("leaves drafts out", () => {
    expect(buildRss(writings)).not.toContain("secret-draft")
  })
})

describe("buildSitemap", () => {
  it("lists the pages and published content as a valid sitemap", () => {
    const doc = parse(buildSitemap({ writings, caseStudies }))

    expect(texts(doc, "loc")).toEqual([
      "https://www.krishnakumar.dev/",
      "https://www.krishnakumar.dev/resume",
      "https://www.krishnakumar.dev/writing",
      "https://www.krishnakumar.dev/case-studies/sample-study",
      "https://www.krishnakumar.dev/writing/newer-post",
      "https://www.krishnakumar.dev/writing/older-post",
    ])
    expect(texts(doc, "lastmod")).toEqual([
      "2025-11-12",
      "2026-03-10",
      "2026-01-02",
    ])
  })
})
