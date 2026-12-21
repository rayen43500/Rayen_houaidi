// Écrit le HTML complet de chaque page dans dist/, pour que Google et les réseaux
// sociaux lisent le contenu sans exécuter JavaScript. Génère aussi sitemap et robots.
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssr = join(root, 'dist-ssr')

const { render, publicPaths, SITE_URL } = await import(pathToFileURL(join(ssr, 'entry-server.js')).href)
const base = new URL(SITE_URL).pathname

let template = await readFile(join(dist, 'index.html'), 'utf8')

const replaceOnce = (html, search, value) => {
  if (!html.includes(search)) throw new Error(`Repère absent de index.html : ${search}`)
  return html.replace(search, () => value)
}

// CSS intégré au HTML : la page s'affiche sans attendre un second fichier.
const stylesheet = template.match(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/)
if (!stylesheet) throw new Error('Feuille de style introuvable dans index.html')
const css = await readFile(join(dist, stylesheet[1].slice(base.length)), 'utf8')
template = replaceOnce(template, stylesheet[0], `<style>${css}</style>`)

const fonts = (await readdir(join(dist, 'assets'))).filter((file) => /^archivo-latin-wdth-normal-.*\.woff2$/.test(file))
if (fonts.length !== 1) throw new Error(`1 police attendue, ${fonts.length} trouvée(s)`)
const preloads = fonts
  .map((file) => `<link rel="preload" as="font" type="font/woff2" crossorigin href="${base}assets/${file}" />`)
  .join('\n    ')

const write = async (file, path) => {
  const page = render(path)
  let html = replaceOnce(template, '<!--head-->', `${page.head}\n    ${preloads}`)
  html = replaceOnce(html, '<!--app-->', page.html)
  await mkdir(dirname(join(dist, file)), { recursive: true })
  await writeFile(join(dist, file), html)
  return page.seo
}

const pages = []
for (const path of publicPaths) pages.push(await write(`${path.slice(1)}index.html`, path))
// Servi par GitHub Pages et Netlify pour toute adresse inconnue.
await write('404.html', '/404/')

const today = new Date().toISOString().slice(0, 10)
await writeFile(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((seo) => `  <url><loc>${seo.canonical}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`,
)
await writeFile(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap.xml', SITE_URL).href}\n`)

await rm(ssr, { recursive: true, force: true })
console.log(`${pages.length} pages écrites, plus la page 404 :\n${pages.map((seo) => seo.canonical).join('\n')}`)
