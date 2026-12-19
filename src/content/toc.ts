export type TocItem = { id: string; text: string; depth: 2 | 3 }

export function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
}

export function createSlugger() {
  const used = new Set<string>()
  return (text: string) => {
    const base = slugify(text) || "section"
    let id = base
    for (let count = 1; used.has(id); count++) id = `${base}-${count}`
    used.add(id)
    return id
  }
}

function plainText(markdown: string) {
  const codeSpans: string[] = []
  return markdown
    .replace(/`([^`]*)`/g, (_, code: string) => {
      codeSpans.push(code)
      return `\uE000${codeSpans.length - 1}\uE000`
    })
    .replace(/\[\^[^\]]+\]/g, "")
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/(\*\*|__|\*|_|~~)(.+?)\1/g, "$2")
    .replace(/\\([\\`*_{}[\]()#+\-.!~])/g, "$1")
    .replace(
      /\uE000(\d+)\uE000/g,
      (_, index: string) => codeSpans[Number(index)]
    )
    .trim()
}

const fence = /^ {0,3}(`{3,}|~{3,})/
const heading = /^ {0,3}(#{2,3})[ \t]+(.+?)(?:[ \t]+#+)?[ \t]*$/

export function extractToc(markdown: string): TocItem[] {
  const slug = createSlugger()
  const items: TocItem[] = []
  let openFence: string | null = null

  for (const line of markdown.split(/\r?\n/)) {
    const fenceMatch = fence.exec(line)
    if (fenceMatch) {
      const marker = fenceMatch[1]
      if (openFence === null) openFence = marker
      else if (marker[0] === openFence[0] && marker.length >= openFence.length)
        openFence = null
      continue
    }
    if (openFence !== null) continue

    const match = heading.exec(line)
    if (!match) continue
    const text = plainText(match[2])
    items.push({ id: slug(text), text, depth: match[1].length as 2 | 3 })
  }
  return items
}

export function readingMinutes(markdown: string) {
  const words = markdown.split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 230))
}

type HastNode = {
  type: string
  tagName?: string
  value?: string
  properties?: Record<string, unknown>
  children?: HastNode[]
}

function hastText(node: HastNode): string {
  if (node.type === "text") return node.value ?? ""
  if (node.properties?.dataFootnoteRef) return ""
  return (node.children ?? []).map(hastText).join("")
}

export function rehypeHeadingIds() {
  return (tree: HastNode) => {
    const slug = createSlugger()
    const visit = (node: HastNode) => {
      if (
        node.type === "element" &&
        (node.tagName === "h2" || node.tagName === "h3")
      ) {
        node.properties ??= {}
        if (!node.properties.id)
          node.properties.id = slug(hastText(node).trim())
        return
      }
      node.children?.forEach(visit)
    }
    visit(tree)
  }
}
