"use client"

import { useEffect, useState } from "react"

import type { TocItem } from "@/content/toc"
import { cn } from "@/lib/utils"

function useActiveHeading(items: ReadonlyArray<TocItem>) {
  const [activeId, setActiveId] = useState(items[0]?.id)

  useEffect(() => {
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((heading): heading is HTMLElement => heading !== null)
    if (headings.length === 0) return

    let frame = 0
    const update = () => {
      frame = 0
      const passed = headings.filter(
        (heading) => heading.getBoundingClientRect().top < 120
      )
      setActiveId((passed.at(-1) ?? headings[0]).id)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      cancelAnimationFrame(frame)
    }
  }, [items])

  return activeId
}

export function TocRail({ items }: { items: ReadonlyArray<TocItem> }) {
  const activeId = useActiveHeading(items)

  return (
    <nav aria-label="On this page" className="toc-rail">
      <p className="eyebrow mb-4">Tree</p>
      <ol className="font-mono text-[13px] leading-normal">
        {items.map((item, index) => {
          const isActive = item.id === activeId
          return (
            <li key={item.id} className={cn(item.depth === 3 && "pl-5")}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "flex gap-2 py-1.5 transition-colors hover:text-foreground",
                  isActive ? "text-foreground" : "text-muted-foreground"
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "transition-colors",
                    isActive ? "text-primary" : "text-border"
                  )}
                >
                  {index === items.length - 1 ? "└" : "├"}
                </span>
                <span>{item.text}</span>
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export function MobileToc({ items }: { items: ReadonlyArray<TocItem> }) {
  return (
    <details className="group mt-8 border bg-card min-[1100px]:hidden">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-4 font-mono text-[13px] text-muted-foreground [&::-webkit-details-marker]:hidden">
        On this page
        <span
          aria-hidden="true"
          className="text-primary transition-transform duration-200 group-open:rotate-90"
        >
          ›
        </span>
      </summary>
      <ol className="px-4 pb-3">
        {items.map((item) => (
          <li key={item.id} className={cn(item.depth === 3 && "pl-4")}>
            <a
              href={`#${item.id}`}
              onClick={(event) =>
                event.currentTarget.closest("details")?.removeAttribute("open")
              }
              className="flex min-h-11 items-center text-[15px] leading-snug hover:text-primary"
            >
              {item.text}
            </a>
          </li>
        ))}
      </ol>
    </details>
  )
}
