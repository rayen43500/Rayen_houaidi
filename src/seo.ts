import { BRAND, EMAIL, GOOGLE_SITE_VERIFICATION, HOME, NAME, SITE_URL, SOCIALS, absoluteUrl, projectPath } from './config/site'
import { skills } from './content/profile'
import { projects, type Project } from './content/projects'

export interface Seo {
  title: string
  description: string
  canonical: string | null
  ogType: 'profile' | 'article' | 'website'
  ogImage: string
  ogImageAlt: string
  jsonLd: object | null
}

/** Pages à écrire en HTML statique et à déclarer dans le sitemap. */
export const publicPaths = [HOME, ...projects.map((project) => projectPath(project.slug))]

const PERSON_ID = `${SITE_URL}#rayen-houaidi`

const person = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: NAME,
  alternateName: [BRAND, 'Houaidi Rayen'],
  url: SITE_URL,
  image: absoluteUrl('images/rayen-houaidi.jpg'),
  jobTitle: 'Développeur full-stack',
  email: EMAIL,
  affiliation: { '@type': 'CollegeOrUniversity', name: 'TEK-UP' },
  knowsAbout: skills.flatMap((skill) => skill.items),
  sameAs: Object.values(SOCIALS),
}

const graph = (...nodes: object[]) => ({ '@context': 'https://schema.org', '@graph': nodes })

const homeSeo: Seo = {
  title: 'Rayen Houaidi | Développeur full-stack web, mobile et IA',
  description:
    'Portfolio de Rayen Houaidi (HRA DEV), développeur full-stack en Tunisie : applications web, mobiles, IA et DevOps. Disponible pour un PFE ou une mission.',
  canonical: SITE_URL,
  ogType: 'profile',
  ogImage: absoluteUrl('images/partage/accueil.jpg'),
  ogImageAlt: 'Rayen Houaidi, développeur full-stack web, mobile et IA',
  jsonLd: graph(
    { '@type': 'WebSite', '@id': `${SITE_URL}#site`, url: SITE_URL, name: NAME, alternateName: BRAND, inLanguage: 'fr' },
    { '@type': 'ProfilePage', '@id': SITE_URL, url: SITE_URL, inLanguage: 'fr', mainEntity: person },
  ),
}

const projectSeo = (project: Project): Seo => {
  const url = absoluteUrl(projectPath(project.slug))
  const image = absoluteUrl(`images/partage/${project.slug}.jpg`)
  return {
    title: `${project.title} | Projet de Rayen Houaidi`,
    description: `${project.tagline}. ${project.summary}`,
    canonical: url,
    ogType: 'article',
    ogImage: image,
    ogImageAlt: project.cover?.alt ?? `${project.title}, projet de ${NAME}`,
    jsonLd: graph(
      {
        '@type': project.repo ? 'SoftwareSourceCode' : 'CreativeWork',
        name: project.title,
        description: project.summary,
        url,
        image,
        inLanguage: 'fr',
        author: { '@type': 'Person', '@id': PERSON_ID, name: NAME, url: SITE_URL },
        keywords: project.stack.join(', '),
        ...(project.repo && { codeRepository: project.repo }),
      },
      ...(project.video && __HAS_DALENDA_VIDEO__
        ? [
            {
              '@type': 'VideoObject',
              name: `${project.title} : présentation`,
              description: project.summary,
              thumbnailUrl: absoluteUrl(project.video.poster),
              contentUrl: absoluteUrl(project.video.file),
              uploadDate: project.video.date,
              duration: project.video.duration,
              inLanguage: 'fr',
            },
          ]
        : []),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: NAME, item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: project.title, item: url },
        ],
      },
    ),
  }
}

export function getSeo(pathname: string): Seo {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`
  if (path === HOME) return homeSeo

  const project = projects.find((candidate) => projectPath(candidate.slug) === path)
  if (project) return projectSeo(project)

  return { ...homeSeo, title: `Page introuvable | ${NAME}`, description: 'Cette page n’existe pas ou a été déplacée.', canonical: null, ogType: 'website', jsonLd: null }
}

const robots = (seo: Seo) => (seo.canonical ? 'index, follow, max-image-preview:large' : 'noindex, follow')

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Balises <head> écrites dans le HTML statique au moment du build. */
export function renderHead(seo: Seo): string {
  const meta = (attribute: 'name' | 'property', key: string, content: string) =>
    `<meta ${attribute}="${key}" content="${escapeHtml(content)}" />`

  return [
    `<title>${escapeHtml(seo.title)}</title>`,
    meta('name', 'description', seo.description),
    meta('name', 'author', NAME),
    meta('name', 'robots', robots(seo)),
    seo.canonical && `<link rel="canonical" href="${seo.canonical}" />`,
    seo.canonical === SITE_URL && GOOGLE_SITE_VERIFICATION && meta('name', 'google-site-verification', GOOGLE_SITE_VERIFICATION),
    meta('property', 'og:type', seo.ogType),
    meta('property', 'og:site_name', `${NAME} (${BRAND})`),
    meta('property', 'og:locale', 'fr_FR'),
    meta('property', 'og:title', seo.title),
    meta('property', 'og:description', seo.description),
    seo.canonical && meta('property', 'og:url', seo.canonical),
    meta('property', 'og:image', seo.ogImage),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '630'),
    meta('property', 'og:image:alt', seo.ogImageAlt),
    meta('name', 'twitter:card', 'summary_large_image'),
    seo.jsonLd && `<script type="application/ld+json">${JSON.stringify(seo.jsonLd).replace(/</g, '\\u003c')}</script>`,
  ]
    .filter(Boolean)
    .join('\n    ')
}

/** Met à jour les balises lors d'une navigation sans rechargement. */
export function applySeo(seo: Seo) {
  document.title = seo.title
  document.querySelector('meta[name="description"]')?.setAttribute('content', seo.description)
  document.querySelector('meta[name="robots"]')?.setAttribute('content', robots(seo))

  let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!seo.canonical) {
    canonical?.remove()
    return
  }
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.rel = 'canonical'
    document.head.append(canonical)
  }
  canonical.href = seo.canonical
}
