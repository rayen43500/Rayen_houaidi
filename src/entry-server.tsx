import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'
import { SITE_URL } from './config/site'
import { getSeo, publicPaths, renderHead } from './seo'

const basename = import.meta.env.BASE_URL

export { SITE_URL, basename, publicPaths }

export function render(path: string) {
  const seo = getSeo(path)
  const html = renderToString(
    <StaticRouter basename={basename} location={`${basename}${path.replace(/^\//, '')}`}>
      <App />
    </StaticRouter>,
  )
  return { html, head: renderHead(seo), seo }
}
