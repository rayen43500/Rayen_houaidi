import { Link } from 'react-router-dom'
import AppSteps from './AppSteps'
import DalendaShowcase from './DalendaShowcase'
import Metrics from './Metrics'
import RoadDemo from './RoadDemo'
import { projectPath } from '../config/site'
import type { Project } from '../content/projects'

/** Projet à la une, dans son propre panneau. Même ordre pour tous : titre et boutons, présentation, chiffres. */
const Showcase = ({ project }: { project: Project }) => {
  const metrics = project.metrics && <Metrics metrics={project.metrics} stacked={project.demo === 'road'} />

  return (
    <article id={project.slug} aria-labelledby={`titre-${project.slug}`} className="overflow-hidden rounded-3xl border border-fg/15 bg-surface">
      <header className="grid gap-6 border-b border-fg/15 p-6 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
        <div>
          <ul aria-label="Domaines" className="flex flex-wrap gap-2 text-sm font-semibold">
            {project.domains.map((domain) => (
              <li key={domain} className="rounded-full border border-fg/40 px-3 py-0.5">{domain}</li>
            ))}
          </ul>
          <h3 id={`titre-${project.slug}`} className="mt-4 text-[clamp(min(2.1rem,10vw),5vw,3.75rem)] leading-none">{project.title}</h3>
          <p className="mt-3 text-xl font-semibold leading-snug text-accent sm:text-2xl">{project.tagline}</p>
          <p className="mt-3 max-w-2xl">{project.summary}</p>
          <p className="mt-2 text-base text-muted">{project.context}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          {project.store && (
            <a href={project.store} target="_blank" rel="noopener" className="btn btn-line">Voir sur Google Play</a>
          )}
          <Link to={projectPath(project.slug)} className="btn btn-solid">
            Voir le projet<span className="sr-only"> {project.title}</span>
          </Link>
        </div>
      </header>

      <div className="p-6 [--gutter:1.5rem] sm:p-10 sm:[--gutter:2.5rem]">
        {project.demo === 'road' ? (
          <div className="grid items-start gap-10 lg:grid-cols-3 lg:gap-8">
            <div className="lg:col-span-2"><RoadDemo /></div>
            {metrics}
          </div>
        ) : (
          <div className="grid gap-10">
            {project.demo === 'dalenda' ? (
              <DalendaShowcase>{metrics}</DalendaShowcase>
            ) : (
              <>
                {project.steps && <AppSteps steps={project.steps} label={project.title} />}
                {metrics}
              </>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

export default Showcase
