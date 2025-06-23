import { loadMDX } from '@/lib/render'
import type { Req } from '@buntal/http'
import type { MetaProps } from 'buntal'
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
    const og = `https://lang.ski/og.png?metadata=${btoa(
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
          site_name: '//lang.ski',
          url: `https://lang.ski/writings/${slug}`,
        },
        twitter: {
          image: og,
          card: 'summary_large_image'
        }
      } satisfies MetaProps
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
  if (data?.notFound) {
    return (
      <div className="container mx-auto prose py-8">
        <h1>Post not found</h1>
        <p>The requested blog post could not be found.</p>
      </div>
    )
  }

  const metadata = useMemo(
    () => (data && 'metadata' in data ? data.metadata : null),
    [data]
  )
  const title = useMemo(() => metadata?.title as string | undefined, [metadata])
  const description = useMemo(
    () => metadata?.description as string | undefined,
    [metadata]
  )
  const date = useMemo(
    () => metadata?.date as string | Date | undefined,
    [metadata]
  )
  const html = useMemo(() => (data && 'html' in data ? data.html : ''), [data])

  return <div className="py-8">

    <div className="container prose mx-auto">
      {/* eslint-disable-next-line @eslint-react/dom/no-dangerously-set-innerhtml */}
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  </div>
}
