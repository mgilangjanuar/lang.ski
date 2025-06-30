import Header from '@/components/header'
import ArrowLeft from '@/components/icons/arrow-left.svg' with { type: 'text' }
import { loadMDX } from '@/lib/render'
import { dateFormat } from '@/lib/utils'
import type { Req } from '@buntal/http'
import { Link, Svg, type MetaProps } from 'buntal'
import { Notfound } from 'buntal/components/notfound'
import { join } from 'path'
import { useMemo } from 'react'

export const $ = async (req: Req) => {
  const slug = req.params.slug
  if (!slug) return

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

  return <div className="pb-8 space-y-8 max-w-4xl mx-auto">
    <Header>
      <div className="flex items-center gap-4 w-full">
        <Link href="/">
          <Svg src={ArrowLeft} className="[&>svg]:size-4 shrink-0" />
        </Link>
        <div className="grid grid-cols-1">
          <span className="truncate font-medium">
            {title}
          </span>
        </div>
      </div>
    </Header>
    <div className="container prose md:prose-lg md:max-w-2xl mx-auto">
      <h1 className="text-balance">{title}</h1>
      <div className="flex items-center gap-2 text-sm md:text-base text-current/70">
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
      {/* eslint-disable-next-line @eslint-react/dom/no-dangerously-set-innerhtml */}
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  </div>
}
