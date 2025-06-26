import { loadMDX } from '@/lib/render'
import { Preview } from '@/lib/render.client'
import { dateFormat } from '@/lib/utils'
import type { Req } from '@buntal/http'
import { Link, type MetaProps } from 'buntal'
import { Notfound } from 'buntal/components/notfound'
import { join } from 'path'
import { useMemo } from 'react'

export const $ = async (req: Req) => {
  const slug = req.params.slug
  if (!slug) return

  console.log('Loading MDX for slug:', slug)
  const mdPath = join(__dirname, slug + '.mdx')

  // Check if MDX file exists
  if (!(await Bun.file(mdPath).exists())) {
    return {
      notFound: true
    }
  }

  try {
    // Load and render MDX content
    const result = await loadMDX(mdPath)
    const { title, description } = result.metadata
    const og = `https://lang.ski/og.png?v=0.0.2&metadata=${btoa(
      JSON.stringify({
        title,
        description
      })
    )}`
    return {
      ...result,
      _meta: {
        title,
        description,
        og: {
          image: og,
          type: 'article',
          site_name: '//lang',
          url: `https://lang.ski/writings/${slug}`,
        },
        twitter: {
          image: og,
          card: 'summary_large_image'
        },
        author: 'M Gilang Januar',
        ...result.metadata.keywords ? {
          keywords: result.metadata.keywords as string
        } : {}
      }
    } satisfies typeof result & {
      _meta: MetaProps
    }
  } catch (error) {
    console.error('Error loading MDX:', error)
    return {
      notFound: true
    }
  }
}

export default function Post({
  data
}: Readonly<{
  data?: Awaited<ReturnType<typeof $>>
}>) {
  if (!data) return
  if (data?.notFound) {
    return <Notfound />
  }

  const metadata = useMemo(
    () => (data && 'metadata' in data ? data.metadata : null),
    [data]
  )
  const title = useMemo(() => metadata?.title as string | undefined, [metadata])
  const date = useMemo(
    () => metadata?.published as string | Date | undefined,
    [metadata]
  )
  const html = useMemo(() => (data && 'html' in data ? data.html : ''), [data])
  const content = useMemo(() => (data && 'content' in data ? data.content : ''), [data])

  return <div className="py-8 space-y-8">
    <div className="container prose mx-auto">
      <h1 className="text-balance">{title}</h1>
      <div className="flex items-center gap-2 text-sm text-current/70">
        <span>
          M Gilang Januar
        </span>
        {date && <>
          <span>
            &#183;
          </span>
          <time dateTime={date.toString()}>
            {dateFormat(date)}
          </time>
        </>}
      </div>
      {typeof window === 'undefined' ? (
        // eslint-disable-next-line @eslint-react/dom/no-dangerously-set-innerhtml
        html ? <div dangerouslySetInnerHTML={{ __html: html }} /> : <></>
      ) : (
        content ? <Preview source={content} /> : <></>
      )}
    </div>
    <div className="container max-w-prose mx-auto">
      <Link href="/" className="text-current/70 hover:text-current cursor-pointer hover:[&>span]:underline underline-offset-4 flex items-center gap-2">
        &larr; <span>back to home</span>
      </Link>
    </div>
  </div>
}
