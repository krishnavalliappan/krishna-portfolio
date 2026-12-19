import { defineCollection, defineConfig } from "@content-collections/core"
import { compileMDX } from "@content-collections/mdx"
import rehypePrettyCode from "rehype-pretty-code"
import remarkGfm from "remark-gfm"
import { z } from "zod"

import { prettyCodeOptions } from "./src/content/code-theme"
import { extractToc, readingMinutes, rehypeHeadingIds } from "./src/content/toc"

const baseSchema = z.object({
  title: z.string().min(1),
  summary: z.string().min(1),
  publishedAt: z.string().date(),
  updatedAt: z.string().date().optional(),
  draft: z.boolean().default(false),
  tags: z.array(z.string().min(1)).min(1),
  content: z.string().min(1),
})

const skipDraftsInProduction = process.env.NODE_ENV === "production"

const mdxOptions = {
  remarkPlugins: [remarkGfm],
  rehypePlugins: [rehypeHeadingIds, [rehypePrettyCode, prettyCodeOptions]],
} satisfies Parameters<typeof compileMDX>[2]

const writing = defineCollection({
  name: "writing",
  directory: "content/writing",
  include: "**/*.mdx",
  schema: baseSchema.extend({ image: z.string().optional() }),
  transform: async (document, context) => {
    if (document.draft && skipDraftsInProduction) return context.skip("draft")
    return {
      ...document,
      slug: document._meta.path,
      toc: extractToc(document.content),
      readingMinutes: readingMinutes(document.content),
      body: await compileMDX(context, document, mdxOptions),
    }
  },
})

const caseStudies = defineCollection({
  name: "caseStudies",
  directory: "content/case-studies",
  include: "**/*.mdx",
  schema: baseSchema.extend({
    role: z.string().min(1),
    stack: z.array(z.string().min(1)).min(1),
    outcome: z.string().min(1),
    image: z.string().optional(),
  }),
  transform: async (document, context) => {
    if (document.draft && skipDraftsInProduction) return context.skip("draft")
    return {
      ...document,
      slug: document._meta.path,
      body: await compileMDX(context, document, mdxOptions),
    }
  },
})

export default defineConfig({ content: [writing, caseStudies] })
