// Runs after the client and SSR builds: renders the app to HTML with the SSR
// bundle and writes it into dist/index.html, so visitors (and crawlers) get
// the full page in the first response and React only hydrates it.
import { readFile, rm, writeFile } from 'node:fs/promises'

const dist = (path) => new URL(`../dist/${path}`, import.meta.url)
const ssrDir = new URL('../dist-ssr/', import.meta.url)

const { render } = await import(new URL('entry-server.js', ssrDir).href)
const html = await readFile(dist('index.html'), 'utf8')

const placeholder = '<div id="root"></div>'
if (!html.includes(placeholder)) throw new Error(`prerender: ${placeholder} not found in dist/index.html`)

// Inline the stylesheet too: at ~12 KB gzipped it costs less than the extra
// round trip a render-blocking <link> adds before the first paint on mobile.
// It goes at the end of <head>, after the image preloads, so those downloads
// start before the browser has parsed ~40 KB of CSS.
const cssLink = /<link rel="stylesheet" crossorigin href="\/(assets\/[^"]+\.css)">/
const cssPath = cssLink.exec(html)?.[1]
if (!cssPath) throw new Error('prerender: stylesheet <link> not found in dist/index.html')
const css = await readFile(dist(cssPath), 'utf8')

const appHtml = render()
const page = html
  .replace(cssLink, '')
  .replace('</head>', () => `<style>${css}</style>\n  </head>`)
  .replace(placeholder, () => `<div id="root">${appHtml}</div>`)
await writeFile(dist('index.html'), page)
await rm(ssrDir, { recursive: true, force: true })

console.log(`Prerendered index.html (${(appHtml.length / 1024).toFixed(1)} KB of markup).`)
