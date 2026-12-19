import { describe, expect, it } from "vitest"

import { articleHead } from "./seo"

const article = {
  slug: "made-up-post",
  title: "A made-up post",
  summary: "Sample summary.",
  publishedAt: "2026-01-02",
}

function meta(head: ReturnType<typeof articleHead>, key: string) {
  return head.meta.find(
    (tag) =>
      ("property" in tag && tag.property === key) ||
      ("name" in tag && tag.name === key)
  )?.content
}

describe("articleHead", () => {
  it("describes the post for link previews and search engines", () => {
    const head = articleHead(article)
    const url = "https://www.krishnakumar.dev/writing/made-up-post"

    expect(head.meta[0]).toEqual({
      title: "A made-up post - Krishnakumar Valliappan",
    })
    expect(meta(head, "description")).toBe("Sample summary.")
    expect(meta(head, "og:title")).toBe("A made-up post")
    expect(meta(head, "og:description")).toBe("Sample summary.")
    expect(meta(head, "og:type")).toBe("article")
    expect(meta(head, "og:url")).toBe(url)
    expect(meta(head, "article:published_time")).toBe("2026-01-02")
    expect(meta(head, "article:modified_time")).toBeUndefined()
    expect(meta(head, "twitter:card")).toBe("summary_large_image")
    expect(head.links).toEqual([{ rel: "canonical", href: url }])
  })

  it("falls back to the site image when the post has none", () => {
    expect(meta(articleHead(article), "og:image")).toBe(
      "https://www.krishnakumar.dev/og.svg"
    )
  })

  it("uses the post image as an absolute URL", () => {
    const head = articleHead({
      ...article,
      image: "/writing/made-up-post/cover.png",
      updatedAt: "2026-01-05",
    })
    expect(meta(head, "og:image")).toBe(
      "https://www.krishnakumar.dev/writing/made-up-post/cover.png"
    )
    expect(meta(head, "article:modified_time")).toBe("2026-01-05")
  })
})
