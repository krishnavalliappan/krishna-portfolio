type Post = { publishedAt: string; draft: boolean }

export function listPosts<T extends Post>(
  posts: ReadonlyArray<T>,
  { includeDrafts = false }: { includeDrafts?: boolean } = {}
) {
  return posts
    .filter((post) => includeDrafts || !post.draft)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
}

const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
]

export function formatPostDate(date: string) {
  const [year, month, day] = date.split("-").map(Number)
  return `${months[month - 1]} ${day}, ${year}`
}
