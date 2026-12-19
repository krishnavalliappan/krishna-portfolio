import { formatPostDate } from "@/lib/posts"

type PostSummary = {
  slug: string
  title: string
  summary: string
  publishedAt: string
  draft: boolean
  tags: readonly string[]
  readingMinutes: number
}

export function PostList({ posts }: { posts: ReadonlyArray<PostSummary> }) {
  return (
    <div>
      <p className="flex justify-between border-b py-4 font-mono text-[13px] text-muted-foreground">
        <span>ls -t ~/writing</span>
        <span>
          total <b className="font-medium text-primary">{posts.length}</b>
        </span>
      </p>
      {posts.length === 0 ? (
        <p className="border-b py-6 font-mono text-[13px] text-muted-foreground">
          No posts yet.
        </p>
      ) : (
        <ol>
          {posts.map((post) => (
            <li key={post.slug}>
              <a
                href={`/writing/${post.slug}`}
                className="group grid gap-1.5 border-b py-6 min-[800px]:grid-cols-[140px_1fr_auto] min-[800px]:items-baseline min-[800px]:gap-6"
              >
                <time
                  dateTime={post.publishedAt}
                  className="font-mono text-[13px] text-muted-foreground"
                >
                  {formatPostDate(post.publishedAt)}
                </time>
                <span>
                  <span className="block text-xl leading-snug font-semibold tracking-[-0.015em] transition-colors group-hover:text-primary">
                    {post.title}
                  </span>
                  <span className="mt-1.5 block text-[15px] leading-normal text-muted-foreground">
                    {post.summary}
                  </span>
                </span>
                <span className="font-mono text-[11px] font-medium tracking-[0.12em] whitespace-nowrap text-primary uppercase min-[800px]:text-right">
                  {post.draft ? "Draft · " : ""}
                  {post.tags[0]} · {post.readingMinutes} min
                </span>
              </a>
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}
