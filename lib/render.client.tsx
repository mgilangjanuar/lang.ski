import { evaluate, type EvaluateOptions } from '@mdx-js/mdx'
import type { MDXProps } from 'mdx/types'
import { useEffect, useState, type FC, type ReactNode } from 'react'
import { Fragment, jsx, jsxs } from 'react/jsx-runtime'

type ReactMDXContent = (props: MDXProps) => ReactNode
type Runtime = Pick<EvaluateOptions, 'jsx' | 'jsxs' | 'Fragment'>

const runtime = { jsx, jsxs, Fragment } as Runtime

export const Preview: FC<{ source: string, html: string }> = ({ source, html }) => {
  const [MdxContent, setMdxContent] = useState<ReactMDXContent | null>(null)

  useEffect(() => {
    console.log('Evaluating MDX source:', source)
    evaluate(source, {
      ...runtime,
      baseUrl: import.meta.url,
    })
      .then(r => {
        setMdxContent(() => r.default as ReactMDXContent)
      })
      .catch(console.error)
  }, [source])

  if (MdxContent) {
    return <MdxContent />
  }

  // eslint-disable-next-line @eslint-react/dom/no-dangerously-set-innerhtml
  return <div id="mdx-content" dangerouslySetInnerHTML={{ __html: html }} />
}
