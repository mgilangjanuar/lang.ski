import { SITE_URL } from '@/lib/config'
import { loadMetadata } from '@/lib/render'
import { h } from '@buntal/http'
import { readdirSync } from 'fs'

const toRssFeed = (blogInfo: { title: string, description: string, url: string }, posts: {
  slug: string
  title: string
  published: string | Date
  [key: string]: unknown
}[]) => {
  const postItems = posts
    .map((post) => {
      const link = blogInfo.url + '/writings/' + post.slug
      const date =
        post.published && new Date(post.published).toUTCString()
      return `<item>
<title>${post.title}</title>
<link>${link}</link>
${date ? `<pubDate>${date}</pubDate>` : ''}
<guid>${link}</guid>
</item>`.replace(/\n/g, '')
    })
    .join('')

  const rssDescription = `
<title>${blogInfo.title}</title>
<description>${blogInfo.description}</description>
<link>${`${blogInfo.url}/rss.xml`}</link>`.replace(/\n/g, '')

  return `<?xml version="1.0" encoding="UTF-8" ?><rss version="2.0"><channel>${rssDescription}${postItems}</channel></rss>`
}

export const GET = h(async (req, res) => {
  const files = readdirSync('./app/writings/[[...slug]]', {
    recursive: true
  }).filter(
    (file) => typeof file === 'string' && file.endsWith('.mdx')
  ) as string[]
  return res
    .headers({ 'Content-Type': 'application/rss+xml' })
    .send(
      toRssFeed(
        {
          title: '//lang',
          description: 'Thoughts from a random technical founder and software engineer',
          url: SITE_URL
        },
        files.map(
          (file) =>
            ({
              ...loadMetadata(`./app/writings/[[...slug]]/${file}`),
              slug: file.replace(/\.mdx$/, '')
            }) as {
              title: string
              slug: string
              published: string | Date
              [key: string]: unknown
            }
        ).sort((a, b) => {
          const dateA = new Date(a.published)
          const dateB = new Date(b.published)
          return dateB.getTime() - dateA.getTime()
        })
      )
    )
})
