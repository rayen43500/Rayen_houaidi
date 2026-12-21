import { useEffect, useRef } from 'react'
import { Outlet, Route, Routes, useLocation, useNavigationType } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import ProjectPage from './pages/ProjectPage'
import NotFound from './pages/NotFound'
import { HOME, projectPath } from './config/site'
import { applySeo, getSeo } from './seo'

const SiteLayout = () => {
  const { pathname, hash, key } = useLocation()
  const navigationType = useNavigationType()
  const handledKey = useRef(key)
  const positions = useRef(new Map<string, number>())
  const previousPath = useRef(pathname)

  useEffect(() => {
    applySeo(getSeo(pathname))
  }, [pathname])

  // Retient où en était chaque page, pour y revenir avec « Retour ».
  useEffect(() => {
    const save = () => positions.current.set(key, window.scrollY)
    window.addEventListener('scroll', save, { passive: true })
    return () => window.removeEventListener('scroll', save)
  }, [key])

  useEffect(() => {
    // Au premier affichage, le navigateur gère lui-même l'ancre et la position.
    if (handledKey.current === key) return
    handledKey.current = key

    const behavior = previousPath.current === pathname ? 'auto' : 'instant'
    previousPath.current = pathname

    const saved = navigationType === 'POP' ? positions.current.get(key) : undefined
    if (saved !== undefined) {
      window.scrollTo({ top: saved, behavior: 'instant' })
      return
    }

    const target = hash ? document.getElementById(hash.slice(1)) : null
    if (target) target.scrollIntoView({ behavior })
    else window.scrollTo({ top: 0, behavior })
  }, [pathname, hash, key, navigationType])

  return (
    <>
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-brand focus:text-coal focus:px-4 focus:py-3"
      >
        Aller au contenu
      </a>
      <Navbar />
      <main id="contenu" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

const App = () => (
  <Routes>
    <Route element={<SiteLayout />}>
      <Route path={HOME} element={<Home />} />
      <Route path={projectPath(':slug')} element={<ProjectPage />} />
      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes>
)

export default App
