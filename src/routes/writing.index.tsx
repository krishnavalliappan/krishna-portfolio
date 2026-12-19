import { createFileRoute } from "@tanstack/react-router"
import { allWritings } from "content-collections"

import { SiteHeader } from "@/components/site/site-header"
import { site } from "@/content/site"
import { PostList } from "@/features/writing/post-list"
import { listPosts } from "@/lib/posts"
import { absoluteUrl } from "@/lib/seo"

const title = "Notes from building with agents"
const description =
  "Short, specific posts about the rules, checks and tools I use to ship with coding agents. Written by hand."

export const Route = createFileRoute("/writing/")({
  loader: () => listPosts(allWritings, { includeDrafts: import.meta.env.DEV }),
  head: () => ({
    meta: [
      { title: `Writing - ${site.name}` },
      { name: "description", content: description },
      { property: "og:title", content: `Writing - ${site.name}` },
      { property: "og:description", content: description },
      { property: "og:url", content: absoluteUrl("/writing") },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/writing") }],
  }),
  component: WritingIndex,
})

function WritingIndex() {
  const posts = Route.useLoaderData()

  return (
    <>
      <SiteHeader />
      <main id="main-content" className="site-shell min-h-svh scroll-mt-14">
        <div className="mx-auto max-w-[1000px] px-5 pb-24 sm:px-8">
          <header className="pt-12 pb-8">
            <p className="eyebrow">
              <span className="mr-3 text-primary">04</span>Writing
            </p>
            <h1 className="mt-6 text-[40px] leading-[1.1] font-semibold tracking-[-0.035em] text-balance sm:text-[56px] sm:leading-[1.05]">
              {title}
            </h1>
            <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-muted-foreground">
              {description}
            </p>
          </header>
          <PostList posts={posts} />
        </div>
      </main>
    </>
  )
}
