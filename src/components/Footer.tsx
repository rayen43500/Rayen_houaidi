import { Link } from 'react-router-dom'
import EmailLink from './EmailLink'
import SocialLinks from './SocialLinks'
import { BRAND, NAME, PHONE_DISPLAY, PHONE_E164, asset } from '../config/site'

const links = [
  { name: 'Projets', to: '/#projets' },
  { name: 'Services', to: '/#services' },
  { name: 'Parcours', to: '/#parcours' },
  { name: 'Contact', to: '/#contact' },
]

const linkClass = 'inline-flex min-h-11 items-center text-white/80 decoration-brand decoration-2 underline-offset-4 hover:text-white hover:underline'

const Footer = () => (
  <footer className="bg-coal pb-[env(safe-area-inset-bottom)] text-white">
    <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1.2fr] lg:gap-16">
      <div className="sm:col-span-2 lg:col-span-1">
        <img src={asset('images/logo-hra-dev-clair.webp')} alt={BRAND} width={358} height={96} loading="lazy" className="h-14 w-auto max-w-full object-contain object-left" />
        <p className="mt-4 max-w-sm text-base text-white/80">
          {BRAND}, c’est Houaidi Rayen : développeur full-stack web, mobile et IA.
        </p>
        <SocialLinks className="mt-6" />
      </div>
      <nav aria-label="Pied de page">
        <h2 className="text-lg">Navigation</h2>
        <ul className="mt-2 text-base">
          {links.map((link) => (
            <li key={link.to}><Link to={link.to} className={linkClass}>{link.name}</Link></li>
          ))}
        </ul>
      </nav>
      <div>
        <h2 className="text-lg">Me joindre</h2>
        <ul className="mt-2 text-base">
          <li><EmailLink className={linkClass} /></li>
          <li><a href={`tel:${PHONE_E164}`} className={linkClass}>{PHONE_DISPLAY}</a></li>
        </ul>
      </div>
    </div>
    <div className="border-t border-white/15">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-6 py-4 text-base text-white/80">
        <p suppressHydrationWarning>{`© ${new Date().getFullYear()} ${NAME}`}</p>
        <button type="button" onClick={() => window.scrollTo({ top: 0 })} className={linkClass}>Retour en haut</button>
      </div>
    </div>
  </footer>
)

export default Footer
