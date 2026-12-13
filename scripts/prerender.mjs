// Roda no fim do build: transforma o app React em HTML estático dentro de dist/index.html,
// injeta as tags de SEO e gera sitemap.xml e robots.txt a partir de src/site.ts.
import { readFile, readdir, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = path.resolve(import.meta.dirname, '..')
const dist = path.join(root, 'dist')
const ssr = path.join(root, 'dist-ssr')

const { render } = await import(pathToFileURL(path.join(ssr, 'entry-server.js')).href)
const { html, head, url } = render()

let page = await readFile(path.join(dist, 'index.html'), 'utf8')

// Pré-carrega a fonte para o título aparecer já com a tipografia certa.
const assets = await readdir(path.join(dist, 'assets'))
const font = assets.find((file) => /bricolage-grotesque-latin-wdth-normal.*\.woff2$/.test(file))
const preload = font
  ? `\n    <link rel="preload" href="./assets/${font}" as="font" type="font/woff2" crossorigin />`
  : ''

if (!page.includes('<!--app-->') || !page.includes('<!--seo:start-->')) {
  throw new Error('index.html perdeu os marcadores <!--app--> ou <!--seo:start-->.')
}

page = page
  .replace(/<!--seo:start-->[\s\S]*<!--seo:end-->/, () => head + preload)
  .replace('<!--app-->', () => html)

await writeFile(path.join(dist, 'index.html'), page)

const today = new Date().toISOString().slice(0, 10)

await writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${url}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`,
)

await writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${url}/sitemap.xml\n`)

await rm(ssr, { recursive: true, force: true })

console.log(`Pré-renderizado: ${(page.length / 1024).toFixed(1)} kB de HTML, sitemap e robots para ${url}`)
