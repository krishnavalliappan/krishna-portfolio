import type { ComponentProps, ReactNode } from "react"

function Figure({
  src,
  alt = "",
  caption,
  children,
}: {
  src?: string
  alt?: string
  caption?: ReactNode
  children?: ReactNode
}) {
  return (
    <figure className="note-figure">
      {src ? (
        <img src={src} alt={alt} loading="lazy" decoding="async" />
      ) : (
        children
      )}
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  )
}

function PullQuote({ children }: { children: ReactNode }) {
  return (
    <blockquote className="pull-quote">
      <p>{children}</p>
    </blockquote>
  )
}

export const mdxComponents = {
  Figure,
  PullQuote,
  img: (props: ComponentProps<"img">) => (
    <img loading="lazy" decoding="async" {...props} />
  ),
  table: (props: ComponentProps<"table">) => (
    <div className="table-scroll" tabIndex={0}>
      <table {...props} />
    </div>
  ),
}
