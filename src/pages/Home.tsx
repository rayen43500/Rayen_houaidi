import { Link } from 'react-router-dom'
import Contact from '../components/Contact'
import HexField from '../components/HexField'
import ProjectGrid from '../components/ProjectGrid'
import Showcase from '../components/Showcase'
import StepTitle from '../components/StepTitle'
import { AVAILABILITY, GITHUB_URL, NAME, asset, projectPath } from '../config/site'
import { journey, process, proofs, services, skills } from '../content/profile'
import { getProject, projects } from '../content/projects'
import { resetTilt, trackPointer } from '../lib/effects'

const [firstName, lastName] = NAME.split(' ')
const featured = projects.filter((project) => project.demo)
const others = projects.filter((project) => !project.demo)
const strip = ['React', 'Node.js', 'Python', 'YOLOv8', 'React Native', 'FastAPI', 'Docker', 'Kubernetes', 'MongoDB', 'TypeScript']

const Home = () => (
  <>
    <section className="relative overflow-hidden">
      <HexField />
      <div className="wrap relative grid lg:min-h-[calc(100svh-8.5rem)] content-center items-center gap-x-8 gap-y-7 py-8 sm:grid-cols-[1.6fr_1fr] lg:gap-x-10">
        <div>
          <h1 className="text-[min(14.5vw,5rem)] leading-[0.95] sm:text-[clamp(3rem,min(9.2vw,17svh),8.5rem)]">
            <span className="rise block overflow-hidden pb-[0.12em]"><span>{firstName}</span></span>{' '}
            <span className="rise -mt-[0.12em] block overflow-hidden pb-[0.06em] text-accent-large"><span>{lastName}</span></span>
          </h1>
          <p className="mt-5 max-w-xl text-xl font-medium leading-snug lg:text-3xl lg:leading-snug">
            Je conçois, développe et mets en ligne des applications web, mobiles et IA.
          </p>
          <p className="mt-3 max-w-lg text-muted">{AVAILABILITY}</p>
          <div className="mt-6 flex flex-col gap-3 sm:items-start lg:flex-row">
            <a href="#projets" className="btn btn-solid">Voir mes projets</a>
            <a href="#contact" className="btn btn-line bg-paper">Proposer un stage ou une mission</a>
          </div>
        </div>
        <div className="order-first w-full max-w-[9rem] sm:order-none sm:max-w-none" onPointerMove={trackPointer} onPointerLeave={resetTilt}>
          <div className="portrait hexagon aspect-[1.15] bg-brand p-1.5 sm:p-2.5">
            <img
              src={asset('images/rayen-houaidi-750.webp')}
              srcSet={`${asset('images/rayen-houaidi-400.webp')} 400w, ${asset('images/rayen-houaidi-750.webp')} 750w`}
              sizes="(min-width: 1024px) 440px, 300px"
              width={750}
              height={746}
              alt={`Portrait de ${NAME}`}
              {...{ fetchpriority: 'high' }}
              className="hexagon h-full w-full object-cover object-top"
            />
          </div>
        </div>
        <ul className="grid gap-3 border-t border-fg/20 pt-5 sm:col-span-2 sm:grid-cols-3 sm:gap-6">
          {proofs.map((proof) => (
            <li key={proof.value} className="leading-snug max-sm:flex max-sm:flex-wrap max-sm:items-baseline max-sm:gap-x-2">
              <span className="text-lg font-bold sm:whitespace-nowrap text-accent-large [font-stretch:115%] lg:text-2xl">{proof.value}</span>{' '}
              <span className="text-base text-muted sm:block">{proof.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <div aria-hidden="true" className="overflow-hidden bg-brand py-4 text-coal">
      <p className="strip w-max whitespace-nowrap text-3xl font-bold [font-stretch:120%] sm:text-5xl">
        {[...strip, ...strip, ...strip, ...strip].map((name, index) => (
          <span key={index} className="mr-10">{name}</span>
        ))}
      </p>
    </div>

    <section id="projets" className="pt-16 sm:pt-24">
      <div className="wrap">
        <h2 className="section-title">Mes {featured.length} projets phares</h2>
        <p className="mt-4 max-w-2xl">Deux projets d’intelligence artificielle et deux applications mobiles publiées sur Google Play.</p>
        <nav aria-label="Projets phares" className="mt-6">
          <ul className="flex flex-wrap gap-2">
            {featured.map((project) => (
              <li key={project.slug}>
                <a href={`#${project.slug}`} className="chip inline-flex items-center">{project.title}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-10 grid gap-10 sm:mt-12 sm:gap-16">
          {featured.map((project) => (
            <Showcase key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>

    <section id="autres-projets" className="section">
      <div className="wrap">
        <h2 className="section-title">Mes autres projets</h2>
        <p className="mb-8 mt-4 max-w-2xl">Jeu, données, paiement et microservices. Filtrez par domaine pour aller plus vite.</p>
        <ProjectGrid projects={others} />
        <a href={`${GITHUB_URL}?tab=repositories`} target="_blank" rel="noopener" className="btn btn-line mt-10">
          Tous mes dépôts GitHub
        </a>
      </div>
    </section>

    <section id="services" className="section bg-surface">
      <div className="wrap">
        <h2 className="section-title">Ce que je peux faire pour vous</h2>
        <p className="mt-4 max-w-2xl">Chaque service est illustré par un projet que vous pouvez consulter.</p>
        <ul className="mt-12 border-t border-fg/25">
          {services.map((service) => (
            <li key={service.title} className="sweep grid gap-x-8 gap-y-2 border-b border-fg/25 py-7 lg:grid-cols-3 lg:items-baseline">
              <h3 className="text-2xl">{service.title}</h3>
              <p className="max-w-xl text-muted">{service.description}</p>
              <Link to={projectPath(service.proof)} className="link justify-self-start text-accent lg:justify-self-end">
                <span>Exemple : {getProject(service.proof)?.title}</span>
              </Link>
            </li>
          ))}
        </ul>

        <h3 className="mt-16 text-3xl">Comment on travaille ensemble</h3>
        <ol className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2 xl:grid-cols-4">
          {process.map((step, index) => (
            <li key={step.title}>
              <StepTitle number={index + 1}>{step.title}</StepTitle>
              <p className="mt-3 text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
        <a href="#contact" className="btn btn-solid mt-10">Parler de mon projet</a>
      </div>
    </section>

    <section id="parcours" className="section">
      <div className="wrap grid gap-16 lg:grid-cols-2 lg:gap-8">
        <div>
          <h2 className="section-title">Mon parcours</h2>
          <ul className="relative mt-10 space-y-10 pl-8">
            <li aria-hidden="true" className="absolute inset-y-1 left-0 w-1 bg-fg/15">
              <span className="draw-line block h-full bg-brand" />
            </li>
            {journey.map((step) => (
              <li key={step.place}>
                <h3 className="text-xl">{step.title}</h3>
                <p className="font-semibold text-accent">{step.place}</p>
                <p className="mt-1 text-muted">{step.description}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="section-title">Mes compétences</h2>
          <dl className="mt-10 border-t border-fg/25">
            {skills.map((skill) => (
              <div key={skill.title} className="grid gap-x-6 border-b border-fg/25 py-4 sm:grid-cols-[1fr_1.6fr]">
                <dt className="font-semibold">{skill.title}</dt>
                <dd className="text-muted">{skill.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>

    <Contact />
  </>
)

export default Home
