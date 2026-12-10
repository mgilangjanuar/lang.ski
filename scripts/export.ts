/**
 * Static export for GitHub Pages.
 *
 * 1. Stages the project into `.buntal` (without server-only routes such as the
 *    AMA feature + API, which need a backend / SQLite).
 * 2. Builds the client bundle + Tailwind CSS.
 * 3. Boots the production server, crawls every page, and writes static
 *    HTML / JSON / images into `out/`.
 *
 * Usage: bun run export
 */
import { $, spawn } from 'bun'
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from 'fs'
import { dirname, join } from 'path'
import { loadMetadata } from '../lib/render'

const ROOT = process.cwd()
const STAGE = join(ROOT, '.buntal')
const OUT = join(ROOT, 'out')
const PORT = Number(process.env.EXPORT_PORT) || 4567
const ORIGIN = `http://localhost:${PORT}`
const POSTS_DIR = join(ROOT, 'app/writings/[[...slug]]')

// files/dirs that must not end up in the static site
const EXCLUDES = new Set([
  'node_modules',
  '.git',
  '.github',
  '.buntal',
  'out',
  '.env',
  'db.sqlite',
  '.DS_Store',
  'app/ama',
  'app/api'
])

// Patches `fetch` so buntal's client-side data requests (`<path>?_$=-1`)
// are served from pre-rendered JSON files instead of the server.
const FETCH_PATCH = `<script>(function(){var f=window.fetch;window.fetch=function(i,o){try{var u=new URL(typeof i==='string'?i:i.url,location.href);if(u.origin===location.origin&&u.searchParams.has('_$')){var p=u.pathname.replace(/\\/+$/,'')||'/index';return f.call(window,'/_data'+p+'.json',o).then(function(r){return r.ok?r:new Response('{"notFound":true}',{headers:{'Content-Type':'application/json'}})})}}catch(e){}return f.apply(window,arguments)}})();</script>`

const write = async (path: string, data: string | ArrayBuffer) => {
  const file = join(OUT, path)
  mkdirSync(dirname(file), { recursive: true })
  await Bun.write(file, data)
  console.log(`  ✓ ${path}`)
}

const get = async (path: string) => {
  const res = await fetch(ORIGIN + path)
  if (!res.ok) throw new Error(`GET ${path} -> ${res.status}`)
  return res
}

const html = async (path: string) =>
  (await (await get(path)).text()).replace('<head>', () => `<head>${FETCH_PATCH}`)

// ---------------------------------------------------------------- 1. stage
console.log('› staging project')
rmSync(STAGE, { recursive: true, force: true })
rmSync(OUT, { recursive: true, force: true })
const keep = (src: string) => {
  const rel = src.slice(ROOT.length + 1)
  return ![...EXCLUDES].some((e) => rel === e || rel.startsWith(e + '/')) && !rel.endsWith('.DS_Store')
}
for (const name of readdirSync(ROOT)) {
  const src = join(ROOT, name)
  if (keep(src)) cpSync(src, join(STAGE, name), { recursive: true, filter: keep })
}
await Bun.write(
  join(STAGE, '.buntal/index.ts'),
  `import { runServer } from 'buntal/server'\nimport config from '../buntal.config'\nrunServer(config)\n`
)

// ---------------------------------------------------------------- 2. build
console.log('› building client bundle')
const env = { ...process.env, NODE_ENV: 'production' }
await $`bun .buntal/index.ts --build`.cwd(STAGE).env(env)
await $`bunx @tailwindcss/cli -i ./app/globals.css -o .buntal/dist/globals.css --minify`.cwd(STAGE).env(env)

// ---------------------------------------------------------------- 3. serve + crawl
console.log('› starting server')
const server = spawn(['bun', '.buntal/index.ts', '--serve'], {
  cwd: STAGE,
  env: { ...env, PORT: String(PORT) },
  stdout: 'ignore',
  stderr: 'inherit'
})

try {
  for (let i = 0; ; i++) {
    try {
      await fetch(ORIGIN + '/favicon.ico')
      break
    } catch {
      if (i > 100) throw new Error('server did not start')
      await Bun.sleep(100)
    }
  }

  console.log('› exporting')

  // static assets: public/ + compiled bundle
  cpSync(join(ROOT, 'public'), OUT, { recursive: true, filter: (s) => !s.endsWith('.DS_Store') })
  cpSync(join(STAGE, '.buntal/dist'), OUT, { recursive: true })

  // home
  await write('index.html', await html('/'))
  await write('_data/index.json', await (await get('/?_$=-1')).text())

  // writings
  const slugs = readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith('.mdx'))
    .map((f) => f.replace(/\.mdx$/, ''))
  for (const slug of slugs) {
    const path = `/writings/${slug}`
    await write(`${path}.html`, await html(path))
    await write(`_data${path}.json`, await (await get(`${path}?_$=-1`)).text())

    const { title, description } = loadMetadata(join(POSTS_DIR, `${slug}.mdx`))
    const metadata = btoa(JSON.stringify({ title, description }))
    await write(`og/${slug}.png`, await (await get(`/og.png?metadata=${metadata}`)).arrayBuffer())
  }

  // misc
  await write('og.png', await (await get('/og.png')).arrayBuffer())
  await write('rss.xml', await (await get('/rss.xml')).text())

  // 404 (served by GitHub Pages for unknown paths)
  const notFound = await fetch(`${ORIGIN}/__404__`)
  await write('404.html', (await notFound.text()).replace('<head>', () => `<head>${FETCH_PATCH}`))

  // disable Jekyll so `_data/` is published as-is
  await write('.nojekyll', '')

  if (existsSync(join(ROOT, 'CNAME'))) cpSync(join(ROOT, 'CNAME'), join(OUT, 'CNAME'))

  console.log(`\n✔ static site exported to ${OUT}`)
} finally {
  server.kill()
}
