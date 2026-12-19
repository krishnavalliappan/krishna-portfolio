import { createFileRoute, notFound } from "@tanstack/react-router"
import { allWritings } from "content-collections"

import { ArticlePage } from "@/features/writing/article-page"
import { articleHead } from "@/lib/seo"

export const Route = createFileRoute("/writing/$slug")({
  loader: ({ params }) => {
    const article = allWritings.find(
      (entry) =>
        entry.slug === params.slug && (import.meta.env.DEV || !entry.draft)
    )
    if (!article) throw notFound()
    return article
  },
  head: ({ loaderData }) =>
    loaderData
      ? articleHead(loaderData)
      : { meta: [{ title: "Writing - Krishnakumar Valliappan" }] },
  component: WritingPage,
})

function WritingPage() {
  return <ArticlePage article={Route.useLoaderData()} />
}
