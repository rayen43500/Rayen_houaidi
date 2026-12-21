import type { PointerEvent } from 'react'
import { flushSync } from 'react-dom'

export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** Transmet la position de la souris au CSS (lueur et inclinaison). */
export const trackPointer = (event: PointerEvent<HTMLElement>) => {
  if (event.pointerType !== 'mouse') return
  const element = event.currentTarget
  const box = element.getBoundingClientRect()
  const x = event.clientX - box.left
  const y = event.clientY - box.top
  element.style.setProperty('--mx', `${x}px`)
  element.style.setProperty('--my', `${y}px`)
  element.style.setProperty('--ry', `${(x / box.width - 0.5) * 14}deg`)
  element.style.setProperty('--rx', `${(0.5 - y / box.height) * 14}deg`)
}

export const resetTilt = (event: PointerEvent<HTMLElement>) => {
  event.currentTarget.style.setProperty('--rx', '0deg')
  event.currentTarget.style.setProperty('--ry', '0deg')
}

/** Applique un changement avec une transition de vue, si le navigateur le permet. */
export const withTransition = (update: () => void) => {
  if (!document.startViewTransition || prefersReducedMotion()) {
    update()
    return null
  }
  return document.startViewTransition(() => flushSync(update))
}

export const THEME_EVENT = 'themechange'

export const toggleTheme = (button: HTMLElement) => {
  const root = document.documentElement
  const next = root.dataset.theme === 'light' ? 'dark' : 'light'
  const { left, top, width, height } = button.getBoundingClientRect()
  const x = left + width / 2
  const y = top + height / 2

  const transition = withTransition(() => {
    root.dataset.theme = next
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Stockage bloqué : le thème reste valable pour cette page.
    }
    window.dispatchEvent(new Event(THEME_EVENT))
  })

  transition?.ready
    .then(() => {
      const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
      root.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 550, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', pseudoElement: '::view-transition-new(root)' },
      )
    })
    .catch(() => {})
}
