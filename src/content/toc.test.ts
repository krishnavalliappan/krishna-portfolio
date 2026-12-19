import { describe, expect, it } from "vitest"

import {
  createSlugger,
  extractToc,
  readingMinutes,
  rehypeHeadingIds,
} from "./toc"

describe("extractToc", () => {
  it("lists h2 and h3 headings with ids in reading order", () => {
    const toc = extractToc(
      [
        "# Title",
        "## Why rules drift",
        "Text.",
        "### What the agent sees",
        "#### Too deep",
        "## Step 1: Define done",
      ].join("\n")
    )
    expect(toc).toEqual([
      { id: "why-rules-drift", text: "Why rules drift", depth: 2 },
      { id: "what-the-agent-sees", text: "What the agent sees", depth: 3 },
      { id: "step-1-define-done", text: "Step 1: Define done", depth: 2 },
    ])
  })

  it("ignores headings inside fenced code", () => {
    const toc = extractToc(
      [
        "## Real",
        "```md",
        "## Not a heading",
        "```",
        "~~~~",
        "## Also not",
        "```",
        "~~~~",
        "## Last",
      ].join("\n")
    )
    expect(toc.map((item) => item.text)).toEqual(["Real", "Last"])
  })

  it("shows inline markdown as plain text", () => {
    const [item] = extractToc(
      "## Use `pnpm` with **care** and [links](https://example.com) ##"
    )
    expect(item).toEqual({
      id: "use-pnpm-with-care-and-links",
      text: "Use pnpm with care and links",
      depth: 2,
    })
  })

  it("keeps ids unique when headings repeat", () => {
    expect(
      extractToc("## Notes\n## Notes\n### Notes").map((item) => item.id)
    ).toEqual(["notes", "notes-1", "notes-2"])
  })
})

describe("rehypeHeadingIds", () => {
  it("gives rendered headings the same ids as the table of contents", () => {
    const markdown = "## Use `pnpm` here\n### Notes\n## Notes"
    const tree = {
      type: "root",
      children: [
        {
          type: "element",
          tagName: "h2",
          children: [
            { type: "text", value: "Use " },
            {
              type: "element",
              tagName: "code",
              children: [{ type: "text", value: "pnpm" }],
            },
            { type: "text", value: " here" },
          ],
        },
        {
          type: "element",
          tagName: "h3",
          children: [{ type: "text", value: "Notes" }],
        },
        {
          type: "element",
          tagName: "section",
          children: [
            {
              type: "element",
              tagName: "h2",
              properties: { id: "footnote-label" },
              children: [{ type: "text", value: "Footnotes" }],
            },
          ],
        },
        {
          type: "element",
          tagName: "h2",
          children: [{ type: "text", value: "Notes" }],
        },
      ],
    }
    rehypeHeadingIds()(tree)
    const ids = [tree.children[0], tree.children[1], tree.children[3]].map(
      (node) => (node as { properties?: { id?: string } }).properties?.id
    )
    expect(ids).toEqual(extractToc(markdown).map((item) => item.id))
    expect(
      (tree.children[2].children[0] as { properties: { id: string } })
        .properties.id
    ).toBe("footnote-label")
  })
})

describe("heading ids for technical headings", () => {
  it("keeps angle brackets inside code spans out of the id the same way on both sides", () => {
    const markdown = "## Use `Array<T>` safely"
    const tree = {
      type: "root",
      children: [
        {
          type: "element",
          tagName: "h2",
          children: [
            { type: "text", value: "Use " },
            {
              type: "element",
              tagName: "code",
              children: [{ type: "text", value: "Array<T>" }],
            },
            { type: "text", value: " safely" },
          ],
        },
      ],
    }
    rehypeHeadingIds()(tree)
    const [item] = extractToc(markdown)
    expect(item.text).toBe("Use Array<T> safely")
    expect(
      (tree.children[0] as { properties?: { id?: string } }).properties?.id
    ).toBe(item.id)
  })

  it("ignores footnote references in headings", () => {
    const tree = {
      type: "root",
      children: [
        {
          type: "element",
          tagName: "h2",
          children: [
            { type: "text", value: "Caching" },
            {
              type: "element",
              tagName: "sup",
              children: [
                {
                  type: "element",
                  tagName: "a",
                  properties: { dataFootnoteRef: true },
                  children: [{ type: "text", value: "1" }],
                },
              ],
            },
          ],
        },
      ],
    }
    rehypeHeadingIds()(tree)
    const [item] = extractToc("## Caching[^cache]")
    expect(item).toEqual({ id: "caching", text: "Caching", depth: 2 })
    expect(
      (tree.children[0] as { properties?: { id?: string } }).properties?.id
    ).toBe("caching")
  })

  it("never repeats an id when a heading already ends in a number", () => {
    expect(
      extractToc("## Notes\n## Notes\n## Notes 1").map((item) => item.id)
    ).toEqual(["notes", "notes-1", "notes-1-1"])
  })
})

describe("createSlugger", () => {
  it("falls back to a stable id for headings with no letters", () => {
    const slug = createSlugger()
    expect([slug("???"), slug("!!!")]).toEqual(["section", "section-1"])
  })
})

describe("readingMinutes", () => {
  it("rounds to whole minutes at about 230 words a minute, never zero", () => {
    expect(readingMinutes("word ".repeat(10))).toBe(1)
    expect(readingMinutes("word ".repeat(2070))).toBe(9)
  })
})
