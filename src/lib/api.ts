const API_BASE =
  typeof window !== 'undefined'
    ? (process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001')
    : (process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001')

export type CmsChapter = {
  num: string
  cat: string
  title: string
  excerpt: string
  by: string
  date: string
  read: string
  img: string
  loc: string
  slug: string
  views: number
}

export type CmsArticle = {
  id: number
  slug: string
  title: string
  excerpt: string
  body: unknown
  bodyBlocks: CmsBodyBlock[] | null
  toc: CmsTocItem[] | null
  heroImage: { url?: string; filename?: string } | null
  heroCaption: string | null
  kicker: string | null
  dek: string | null
  location: string | null
  readTime: number | null
  author: { name?: string } | null
  categories: { title?: string }[] | null
  tags: { tag: string }[] | null
  publishedAt: string | null
  locale: string
  isGated: boolean
  gateMode: 'full' | 'preview'
}

export type CmsBodyBlock =
  | { type: 'p'; runs: CmsProseRun[] }
  | { type: 'h3'; text: string; id?: string }
  | { type: 'quote'; text: string }
  | { type: 'image'; src: string; caption: string }

export type CmsProseRun =
  | { kind: 'text'; text: string }
  | { kind: 'mark'; text: string }
  | { kind: 'fn'; n: number }

export type CmsTocItem = { id: string; label: string }

export async function fetchArticlesFeed(
  locale = 'is',
  limit = 20,
): Promise<{ data: CmsChapter[]; totalDocs: number }> {
  const res = await fetch(
    `${API_BASE}/api/public/articles/feed?locale=${locale}&limit=${limit}`,
    { cache: 'no-store' },
  )
  if (!res.ok) throw new Error(`Feed fetch failed: ${res.status}`)
  return res.json() as Promise<{ data: CmsChapter[]; totalDocs: number }>
}

export async function fetchArticle(
  slug: string,
  locale = 'is',
): Promise<CmsArticle | null> {
  const res = await fetch(
    `${API_BASE}/api/public/articles/${slug}?locale=${locale}`,
    { cache: 'no-store' },
  )
  if (res.status === 404) return null
  if (!res.ok) throw new Error(`Article fetch failed: ${res.status}`)
  return res.json() as Promise<CmsArticle>
}
