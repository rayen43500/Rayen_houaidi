import { useState } from 'react'
import { asset } from '../config/site'

// Sortie du modèle (best.pt, seuil 25 %) sur cette image, en pourcentage de sa taille.
const detection = { left: 38.7, top: 40.5, width: 36, height: 37, label: 'Faïençage 67 %' }

/** Compare l'image de la route et la détection du modèle. */
const RoadDemo = () => {
  const [position, setPosition] = useState(30)
  const image = (width: number) => asset(`images/projets/smartroad-route-${width}.webp`)

  return (
    <figure>
      <div className="relative overflow-hidden rounded-2xl has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-brand">
        <img
          src={image(800)}
          srcSet={`${image(800)} 800w, ${image(1600)} 1600w`}
          sizes="(min-width: 1024px) 860px, 94vw"
          width={1600}
          height={985}
          loading="lazy"
          decoding="async"
          alt="Route fissurée : le modèle de SmartRoad AI encadre une zone de faïençage avec 67 % de confiance"
          className="h-auto w-full"
        />
        <div aria-hidden="true" className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${position}%)` }}>
          <div
            className="absolute border-[3px] border-brand sm:border-4"
            style={{
              left: `${detection.left}%`,
              top: `${detection.top}%`,
              width: `${detection.width}%`,
              height: `${detection.height}%`,
            }}
          >
            <span className="absolute -left-[3px] bottom-full whitespace-nowrap bg-brand px-2 py-0.5 text-sm font-semibold text-coal sm:-left-1 sm:text-base">
              {detection.label}
            </span>
          </div>
        </div>
        <span className="absolute left-3 top-3 max-sm:hidden rounded-full bg-coal px-3 py-1 text-sm font-semibold text-white">Image</span>
        <span className="absolute right-3 top-3 max-sm:hidden rounded-full bg-brand px-3 py-1 text-sm font-semibold text-coal">Détection IA</span>
        <div aria-hidden="true" className="absolute inset-y-0 w-1 -translate-x-1/2 bg-brand" style={{ left: `${position}%` }}>
          <span className="hexagon absolute left-1/2 top-1/2 flex h-12 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-brand">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="#0a0a0a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />
            </svg>
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          aria-label="Comparer l’image et la détection"
          className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
        />
      </div>
      <figcaption className="mt-3 text-base text-muted">
        Faites glisser pour comparer. Sur cette image de démonstration, mon modèle repère des fissures en faïençage avec
        67 % de confiance.
      </figcaption>
    </figure>
  )
}

export default RoadDemo
