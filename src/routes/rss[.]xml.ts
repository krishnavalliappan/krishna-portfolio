import { createFileRoute } from "@tanstack/react-router"
import { allWritings } from "content-collections"

import { buildRss } from "@/lib/feeds"

export const Route = createFileRoute("/rss.xml")({
  server: {
    handlers: {
      GET: () =>
        new Response(buildRss(allWritings), {
          headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
        }),
    },
  },
})
