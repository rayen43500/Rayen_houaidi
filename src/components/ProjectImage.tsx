import { asset } from '../config/site'
import type { Shot } from '../content/projects'

interface ProjectImageProps {
  shot: Shot
  /** Largeur affichée, pour que le navigateur choisisse le bon fichier. */
  sizes: string
  className?: string
  priority?: boolean
}

const ProjectImage = ({ shot, sizes, className = '', priority = false }: ProjectImageProps) => {
  const url = (width: number) => asset(`images/projets/${shot.file}-${width}.webp`)
  const isPhone = shot.width === 500

  return (
    <img
      src={url(isPhone ? 500 : 800)}
      srcSet={isPhone ? undefined : `${url(800)} 800w, ${url(1600)} ${shot.width}w`}
      sizes={isPhone ? undefined : sizes}
      width={shot.width}
      height={shot.height}
      alt={shot.alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      className={`h-auto w-full ${className}`}
    />
  )
}

export default ProjectImage
