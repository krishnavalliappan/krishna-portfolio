import { createFileRoute } from "@tanstack/react-router"
import { allCaseStudies, allWritings } from "content-collections"

import { buildSitemap } from "@/lib/feeds"

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () =>
        new Response(
          buildSitemap({ writings: allWritings, caseStudies: allCaseStudies }),
          { headers: { "Content-Type": "application/xml; charset=utf-8" } }
        ),
    },
  },
})
