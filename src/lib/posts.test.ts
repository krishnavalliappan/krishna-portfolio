import { describe, expect, it } from "vitest"

import { formatPostDate, listPosts } from "./posts"

const posts = [
  { slug: "older", publishedAt: "2026-01-02", draft: false },
  { slug: "draft", publishedAt: "2026-06-01", draft: true },
  { slug: "newer", publishedAt: "2026-03-04", draft: false },
]

describe("listPosts", () => {
  it("lists published posts newest first", () => {
    expect(listPosts(posts).map((post) => post.slug)).toEqual([
      "newer",
      "older",
    ])
  })

  it("can include drafts for local previews", () => {
    expect(
      listPosts(posts, { includeDrafts: true }).map((post) => post.slug)
    ).toEqual(["draft", "newer", "older"])
  })
})

describe("formatPostDate", () => {
  it("formats the calendar date without shifting it by time zone", () => {
    expect(formatPostDate("2026-12-01")).toBe("Dec 1, 2026")
    expect(formatPostDate("2026-01-31")).toBe("Jan 31, 2026")
  })
})
