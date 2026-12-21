import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Bars3Icon, MoonIcon, SunIcon, XMarkIcon } from '@heroicons/react/24/outline'
import { BRAND, HOME, NAME, asset } from '../config/site'
import { toggleTheme } from '../lib/effects'

const links = [
  { name: 'Projets', to: '/#projets' },
  { name: 'Services', to: '/#services' },
  { name: 'Parcours', to: '/#parcours' },
]

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const close = () => setIsOpen(false)

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen])

  return (
    <header className="sticky top-0 z-40 border-b border-fg/15 bg-paper">
      <nav aria-label="Navigation principale" className="site-nav wrap flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
        <Link to={HOME} onClick={close} className="flex min-h-12 min-w-0 items-center">
          {(['dark', 'light'] as const).map((theme) => (
            <img
              key={theme}
              src={asset(theme === 'dark' ? 'images/logo-hra-dev-clair.webp' : 'images/logo-hra-dev.webp')}
              alt={`${NAME}, ${BRAND} : accueil`}
              width={358}
              height={96}
              className={`h-8 w-auto min-w-0 object-contain object-left max-[359px]:h-6 sm:h-10 ${theme === 'dark' ? 'only-dark' : 'only-light'}`}
            />
          ))}
        </Link>

        <div className="flex shrink-0 items-center gap-1 md:gap-3">
          <ul className="hidden items-center md:flex">
            {links.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="flex min-h-12 items-center px-4 font-semibold decoration-brand decoration-2 underline-offset-8 hover:underline">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={(event) => toggleTheme(event.currentTarget)}
            aria-label="Changer entre fond noir et fond blanc"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full hover:text-accent"
          >
            <SunIcon className="only-dark h-6 w-6" aria-hidden="true" />
            <MoonIcon className="only-light h-6 w-6" aria-hidden="true" />
          </button>
          <Link to="/#contact" onClick={close} className="nav-cta btn btn-solid whitespace-nowrap px-5 max-sm:px-4 max-sm:text-sm max-[359px]:px-3">
            <span className="sm:hidden">Contact</span>
            <span className="hidden sm:inline">Me contacter</span>
          </Link>
          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-expanded={isOpen}
            aria-controls="menu-mobile"
            aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="-mr-2 flex h-12 w-12 items-center justify-center md:hidden"
          >
            {isOpen ? <XMarkIcon className="h-7 w-7" aria-hidden="true" /> : <Bars3Icon className="h-7 w-7" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <div aria-hidden="true" className="progress absolute inset-x-0 -bottom-px h-0.5 bg-brand" />

      <div id="menu-mobile" hidden={!isOpen} className="absolute inset-x-0 top-full border-b border-fg/15 bg-paper md:hidden">
        <ul className="wrap pb-4">
          {[...links, { name: 'Contact', to: '/#contact' }].map((link) => (
            <li key={link.to}>
              <Link to={link.to} onClick={close} className="flex min-h-14 items-center text-xl font-semibold">{link.name}</Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}

export default Navbar
