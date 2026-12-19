import { createFileRoute } from "@tanstack/react-router"

import { Portfolio } from "@/features/portfolio/portfolio"
import { site } from "@/content/site"

export const Route = createFileRoute("/")({
  head: () => ({ links: [{ rel: "canonical", href: site.website }] }),
  component: Portfolio,
})
