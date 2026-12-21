import { useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import LayerDiagram from './LayerDiagram'
import ProjectImage from './ProjectImage'
import { projectPath } from '../config/site'
import { domains, type Domain, type Project } from '../content/projects'
import { trackPointer, withTransition } from '../lib/effects'

const CardMedia = ({ project }: { project: Project }) => {
  if (project.cover) return <ProjectImage shot={project.cover} sizes="(min-width: 768px) 610px, 94vw" className="card-media md:h-full md:object-cover md:object-top" />
  if (project.layers) {
    return (
      <div className="flex min-h-full items-center px-4 py-8">
        <LayerDiagram layers={project.layers} title={project.title} compact />
      </div>
    )
  }
  return (
    <div className="card-media flex justify-center gap-4 px-6 pt-8">
      {project.phones?.slice(0, 3).map((shot, index) => (
        <div key={shot.file} className={`w-1/3 max-w-[11rem] ${index === 0 ? '' : 'translate-y-8'} ${index === 2 ? 'max-sm:hidden' : ''} max-sm:w-1/2`}>
          <ProjectImage shot={shot} sizes="180px" className="rounded-xl" />
        </div>
      ))}
    </div>
  )
}

const ProjectGrid = ({ projects }: { projects: Project[] }) => {
  const [filter, setFilter] = useState<Domain | null>(null)
  // Seuls les domaines présents dans la liste sont proposés
  const available = domains.filter((domain) => projects.some((project) => project.domains.includes(domain)))
  const shown = projects.filter((project) => !filter || project.domains.includes(filter))

  const select = (next: Domain | null) => {
    const root = document.documentElement
    root.classList.add('filtering')
    const transition = withTransition(() => setFilter(next))
    const done = () => root.classList.remove('filtering')
    if (transition) transition.finished.then(done, done)
    else done()
  }

  return (
    <>
      <div role="group" aria-label="Filtrer les projets" className="flex flex-wrap gap-2">
        {[null, ...available].map((domain) => (
          <button key={domain ?? 'tous'} type="button" aria-pressed={filter === domain} onClick={() => select(domain)} className="chip">
            {domain ?? 'Tous'}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">{shown.length} projets affichés</p>

      <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:gap-8">
        {shown.map((project) => (
          <li
            key={project.slug}
            onPointerMove={trackPointer}
            className="project-card glow flex flex-col rounded-3xl"
            style={{ '--card': `card-${project.slug}` } as CSSProperties}
          >
            <div className="card-visual aspect-[1.6] overflow-hidden rounded-t-3xl bg-fg/5 max-md:aspect-auto max-md:max-h-96">
              <CardMedia project={project} />
            </div>
            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <h3 className="text-2xl sm:text-3xl">
                <Link to={projectPath(project.slug)} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
                  {project.title}
                </Link>
              </h3>
              <p className="mt-2 font-semibold text-accent">{project.tagline}</p>
              <p className="mt-3 text-muted">{project.summary}</p>
              <p className="mt-auto pt-5 text-base text-muted">{project.stack.slice(0, 4).join(', ')}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}

export default ProjectGrid
