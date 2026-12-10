import { compile } from '@mdx-js/mdx'
import { readFileSync } from 'fs'
import matter from 'gray-matter'
import { renderToStaticMarkup } from 'react-dom/server'
import rehypePrettyCode from 'rehype-pretty-code'

interface MDXResult {
  html: string
  metadata: {
    title: string,
    description?: string,
    [key: string]: unknown
  }
}

async function renderMDXToStaticMarkup(filePath: string): Promise<MDXResult> {
  const fileContent = readFileSync(filePath, 'utf8')
  const { content, data } = matter(fileContent)

  const blob = await compile(content, {
    outputFormat: 'program',
    // Add JSX runtime for React 19
    jsxImportSource: 'react',
    rehypePlugins: [[rehypePrettyCode]]
  }).then((code) => {
    return new Blob([String(code)], { type: 'application/javascript' })
  })

  const url = URL.createObjectURL(blob)

  try {
    const component = await import(url)
    const ComponentType = component.default
    const html = renderToStaticMarkup(<ComponentType />)
      .replace(/(\s?)<a /gi, '$1<a target="_blank" ')
      .replace(/(\s?)<img /gi, '$1<img loading="lazy" ')
    return {
      html,
      metadata: {
        title: 'Untitled Post',
        ...data
      }
    }
  } finally {
    URL.revokeObjectURL(url)
  }
}

// Runtime function for dynamic MDX loading
export async function loadMDX(filePath: string): Promise<MDXResult> {
  return renderMDXToStaticMarkup(filePath)
}

export function loadMetadata(filePath: string): Record<string, unknown> {
  const fileContent = readFileSync(filePath, 'utf8')
  return matter(fileContent).data
}
