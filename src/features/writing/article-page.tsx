import { MDXContent } from "@content-collections/mdx/react"

import { SiteHeader } from "@/components/site/site-header"
import type { TocItem } from "@/content/toc"
import { site } from "@/content/site"
import { formatPostDate } from "@/lib/posts"

import { mdxComponents } from "./mdx-components"
import { MobileToc, TocRail } from "./table-of-contents"

export type Article = {
  title: string
  summary: string
  publishedAt: string
  updatedAt?: string
  draft: boolean
  tags: readonly string[]
  readingMinutes: number
  toc: ReadonlyArray<TocItem>
  body: string
}

const initials = site.name
  .split(" ")
  .map((part) => part[0])
  .join("")

export function ArticlePage({ article }: { article: Article }) {
  const hasToc = article.toc.length > 1

  return (
    <>
      <SiteHeader />
      <main id="main-content" className="site-shell min-h-svh scroll-mt-14">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <a
            href="/writing"
            className="mt-8 inline-flex min-h-11 items-center font-mono text-[13px] text-muted-foreground transition-colors hover:text-foreground"
          >
            ← cd ~/writing
          </a>
          <div className="grid grid-cols-1 min-[1100px]:grid-cols-[240px_minmax(0,680px)_1fr] min-[1100px]:gap-x-16">
            <div className="hidden min-[1100px]:block">
              {hasToc ? <TocRail items={article.toc} /> : null}
            </div>
            <article className="min-w-0">
              <header className="border-b pt-8 pb-12">
                <p className="eyebrow flex flex-wrap gap-x-6 gap-y-2 leading-snug">
                  <span className="text-primary">Writing</span>
                  <time dateTime={article.publishedAt}>
                    {formatPostDate(article.publishedAt)}
                  </time>
                  <span>{article.readingMinutes} min read</span>
                  <span>{article.tags.join(" / ")}</span>
                  {article.draft ? (
                    <span className="text-destructive">Draft</span>
                  ) : null}
                </p>
                <h1 className="mt-6 text-[40px] leading-[1.1] font-semibold tracking-[-0.035em] text-balance sm:text-[56px] sm:leading-[1.05]">
                  {article.title}
                </h1>
                <p className="mt-6 max-w-[40ch] text-xl leading-normal text-muted-foreground">
                  {article.summary}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                  <span
                    aria-hidden="true"
                    className="grid size-8 place-items-center border bg-muted font-mono text-xs font-semibold text-primary"
                  >
                    {initials}
                  </span>
                  <span>{site.name}</span>
                  {article.updatedAt ? (
                    <span className="font-mono text-xs">
                      · Updated{" "}
                      <time dateTime={article.updatedAt}>
                        {formatPostDate(article.updatedAt)}
                      </time>
                    </span>
                  ) : null}
                </div>
                {hasToc ? <MobileToc items={article.toc} /> : null}
              </header>
              <div className="prose-notes">
                <MDXContent code={article.body} components={mdxComponents} />
              </div>
            </article>
          </div>
        </div>
      </main>
    </>
  )
}
