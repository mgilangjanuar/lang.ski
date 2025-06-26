import { evaluate, type EvaluateOptions } from '@mdx-js/mdx'
import type { MDXProps } from 'mdx/types'
import { useEffect, useState, type FC, type ReactNode } from 'react'
import { Fragment, jsx, jsxs } from 'react/jsx-runtime'
import { MDXProvider } from '@mdx-js/react'

type ReactMDXContent = (props: MDXProps) => ReactNode
type Runtime = Pick<EvaluateOptions, 'jsx' | 'jsxs' | 'Fragment'>

const runtime = { jsx, jsxs, Fragment } as Runtime

export const Preview: FC<{ source?: string }> = ({ source = '' }) => {
  const [MdxContent, setMdxContent] = useState<ReactMDXContent>(() => () => null)

  useEffect(() => {
    evaluate(source, runtime)
      .then(r => setMdxContent(
        () => r.default as ReactMDXContent)
      )
  }, [source])

  return <MDXProvider>
    <MdxContent />
  </MDXProvider>
}
