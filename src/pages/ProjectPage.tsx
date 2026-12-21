import { Link, useParams } from 'react-router-dom'
import AppSteps from '../components/AppSteps'
import BackButton from '../components/BackButton'
import DalendaShowcase from '../components/DalendaShowcase'
import LayerDiagram from '../components/LayerDiagram'
import Metrics from '../components/Metrics'
import ProjectImage from '../components/ProjectImage'
import RoadDemo from '../components/RoadDemo'
import NotFound from './NotFound'
import { HOME, projectPath } from '../config/site'
import { getProject, projects, type Project } from '../content/projects'

const Lead = ({ project }: { project: Project }) => {
  if (project.demo === 'dalenda') return <DalendaShowcase />
  if (project.demo === 'road') return <RoadDemo />
  if (project.steps) return <AppSteps steps={project.steps} label={project.title} />
  if (project.cover) {
    return <ProjectImage shot={project.cover} sizes="(min-width: 1280px) 1240px, 94vw" className="rounded-2xl border border-fg/15" priority />
  }
  if (project.layers) return <LayerDiagram layers={project.layers} title={project.title} />
  return <Phones project={project} priority />
}

const Phones = ({ project, priority }: { project: Project; priority?: boolean }) => (
  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
    {project.phones?.map((shot) => (
      <ProjectImage key={shot.file} shot={shot} sizes="250px" className="rounded-2xl border border-fg/15" priority={priority} />
    ))}
  </div>
)

const ProjectPage = () => {
  const project = getProject(useParams().slug)
  if (!project) return <NotFound />

  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  const shots = project.demo && project.cover ? [project.cover, ...(project.shots ?? [])] : (project.shots ?? [])
  const showPhones = Boolean(project.phones && (project.cover || project.demo))

  return (
    <article>
      <header className="wrap pb-16 pt-8 sm:pb-24">
        <BackButton />
        <h1 className="mt-8 text-[min(11vw,7rem)] leading-[0.95]">{project.title}</h1>
        <p className="mt-5 text-2xl font-semibold leading-snug text-accent sm:text-3xl">{project.tagline}</p>
        <p className="mt-4 max-w-3xl text-xl leading-snug">{project.summary}</p>
        {(project.store || project.live || project.repo) && (
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {project.store && (
              <a href={project.store} target="_blank" rel="noopener" className="btn btn-solid">Voir sur Google Play</a>
            )}
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener" className={`btn ${project.store ? 'btn-line' : 'btn-solid'}`}>Ouvrir le site</a>
            )}
            {project.repo && (
              <a href={project.repo} target="_blank" rel="noopener" className={`btn ${project.live ? 'btn-line' : 'btn-solid'}`}>
                Voir le code sur GitHub
              </a>
            )}
          </div>
        )}
        <div className="mt-12">
          <Lead project={project} />
        </div>
        {project.metrics && (
          <div className="mt-12">
            <Metrics metrics={project.metrics} />
          </div>
        )}
      </header>

      <div className="bg-surface">
        <div className="wrap section grid gap-12 lg:grid-cols-[1.7fr_1fr] lg:gap-20">
          <div>
            <h2 className="text-3xl">Le besoin</h2>
            <p className="mt-4 max-w-2xl">{project.need}</p>
            <h2 className="mt-14 text-3xl">Ce qui a été construit</h2>
            <ul className="mt-5 max-w-2xl list-disc space-y-3 pl-6 marker:text-brand">
              {project.built.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="space-y-10">
            <p className="rounded-2xl bg-brand p-6 text-xl font-semibold leading-snug text-coal">{project.highlight}</p>
            <div>
              <h2 className="text-xl">Cadre</h2>
              <p className="mt-2 text-muted">{project.context}</p>
            </div>
            <div>
              <h2 className="text-xl">Technologies</h2>
              <p className="mt-2 text-muted">{project.stack.join(', ')}</p>
            </div>
          </div>
        </div>
      </div>

      {project.cover && project.layers && (
        <div className="wrap pt-16 sm:pt-24">
          <h2 className="section-title mb-10">Architecture</h2>
          <LayerDiagram layers={project.layers} title={project.title} />
        </div>
      )}

      {(showPhones || shots.length > 0) && (
        <div className="wrap section">
          <h2 className="section-title">En images</h2>
          {showPhones && (
            <div className="mt-10">
              <Phones project={project} />
            </div>
          )}
          <div className={`mt-6 grid items-start gap-5 ${shots.length > 1 ? 'md:grid-cols-2' : ''}`}>
            {shots.map((shot) => (
              <ProjectImage key={shot.file} shot={shot} sizes={shots.length > 1 ? '(min-width: 768px) 610px, 94vw' : '94vw'} className="rounded-2xl border border-fg/15" />
            ))}
          </div>
        </div>
      )}

      <div className="border-t border-fg/20">
        <div className="wrap flex flex-col gap-4 py-12 sm:flex-row sm:items-center sm:justify-between">
          <Link to={projectPath(next.slug)} className="link text-xl">Projet suivant : {next.title}</Link>
          <div className="flex flex-col gap-3 sm:flex-row">
            <BackButton />
            <Link to={`${HOME}#contact`} className="btn btn-solid">Parler d’un projet similaire</Link>
          </div>
        </div>
      </div>
    </article>
  )
}

export default ProjectPage
