// Seul endroit à modifier si l'adresse du site change (domaine, Netlify, Vercel...).
// Toujours terminer par un « / ». Le chemin de base de Vite en est déduit.
export const SITE_URL = 'https://rayen43500.github.io/Rayen_houaidi/'

// Code « balise HTML » fourni par Google Search Console (laisser vide si non utilisé).
export const GOOGLE_SITE_VERIFICATION = ''

export const NAME = 'Rayen Houaidi'
/** HRA DEV = Houaidi Rayen : signature personnelle. */
export const BRAND = 'HRA DEV'

// À mettre à jour dès que la situation change.
export const AVAILABILITY = 'Disponible pour un stage de fin d’études (PFE) et des missions freelance.'

export const EMAIL = 'rayen.9b7@gmail.com'
export const PHONE_DISPLAY = '+216 29 833 609'
export const PHONE_E164 = '+21629833609'
export const WHATSAPP_URL = 'https://wa.me/21629833609'
export const GITHUB_URL = 'https://github.com/rayen43500'

export const SOCIALS = {
  linkedin: 'https://www.linkedin.com/in/houaidi-rayen/',
  github: GITHUB_URL,
  facebook: 'https://www.facebook.com/rayen.houaidi.1/',
  instagram: 'https://www.instagram.com/rayen_houaidi/',
}

export const HOME = '/'
export const projectPath = (slug: string) => `/projets/${slug}/`

/** URL d'un fichier du dossier public, en tenant compte du chemin de base. */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`

/** URL absolue, pour les balises lues par Google et les réseaux sociaux. */
export const absoluteUrl = (path: string) => new URL(path.replace(/^\//, ''), SITE_URL).href
