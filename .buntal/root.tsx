/// <reference lib="dom" />
/// <reference lib="dom.iterable" />

import { App } from 'buntal'
import { lazy } from 'react'
import { createRoot } from 'react-dom/client'

const Layout0 = lazy(() => import('../app/layout'))
const Page0 = lazy(() => import('../app/index'))

window.process = {} as any
window.process.env = {}
const root = createRoot(document)
root.render(<App rootLayout={{ element: Layout0, ssr: false, data: undefined }}
  routes={[
    { regex: "^\\/$", element: Page0, ssr: false, layouts: [] }
  ]}
/>)
