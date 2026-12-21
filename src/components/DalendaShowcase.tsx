import type { ReactNode } from 'react'
import ProjectImage from './ProjectImage'
import StepTitle from './StepTitle'
import { asset } from '../config/site'
import { getProject } from '../content/projects'

const steps = [
  {
    title: 'Elle lit',
    text: 'Chaque e-mail reçu par le cabinet est ouvert et analysé dès son arrivée.',
    example: '« Je voudrais un rendez-vous jeudi vers 10h. »',
  },
  {
    title: 'Elle comprend',
    text: 'Elle reconnaît la demande et repère les détails utiles : la date, l’heure, le motif.',
    example: 'Rendez-vous, jeudi, 10h, contrôle de tension.',
  },
  {
    title: 'Elle prépare',
    text: 'Elle vérifie l’agenda, consulte les documents du cabinet et rédige la réponse.',
    example: '« Le docteur est disponible jeudi à 10h. Je confirme ? »',
  },
  {
    title: 'Vous validez',
    text: 'Le cabinet relit, corrige si besoin, puis envoie. Rien ne part sans son accord, sauf réglage contraire.',
    example: 'Un clic, et le patient a sa réponse.',
  },
]

const Video = () => (
  <figure className="mx-auto w-full max-w-xs lg:max-w-none">
    {/* La vidéo est verticale, enregistrée avec des bandes blanches : object-cover les masque. */}
    <video
      src={asset('dalanda.mp4')}
      poster={asset('images/projets/dalenda-video.webp')}
      controls
      playsInline
      preload="none"
      aria-label="Vidéo de présentation de Secrétaire Dalenda"
      className="aspect-[9/16] w-full rounded-2xl border border-fg/15 bg-white object-cover"
    />
    <figcaption className="mt-3 text-base text-muted">La présentation en 33 secondes, avec le son.</figcaption>
  </figure>
)

const Screens = () => {
  const project = getProject('secretaire-dalenda')
  const shots = [project?.cover, project?.shots?.[0]].filter((shot) => shot !== undefined)

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
      {shots.map((shot) => (
        <ProjectImage key={shot.file} shot={shot} sizes="(min-width: 1024px) 560px, 90vw" className="rounded-2xl border border-fg/15" />
      ))}
    </div>
  )
}

/** Explication en quatre étapes à gauche, vidéo de présentation (ou captures) à droite. */
const DalendaShowcase = ({ children }: { children?: ReactNode }) => (
  <div className={`grid items-start gap-10 lg:gap-8 ${__HAS_DALENDA_VIDEO__ ? 'lg:grid-cols-[1fr_20rem]' : 'lg:grid-cols-[1.15fr_1fr]'}`}>
    <div className="grid gap-10">
      <div className="max-w-3xl space-y-4">
        <p>
          Dans un cabinet médical ou d’avocats, le secrétariat passe beaucoup de temps à trier les e-mails et à fixer
          des rendez-vous. J’ai créé Secrétaire Dalenda pour faire ce travail, en laissant la décision au cabinet.
        </p>
        <p className="font-semibold">
          J’ai développé l’application seul : l’interface, le serveur, l’analyse des messages par IA et les
          automatisations.
        </p>
      </div>
      <ol className="grid gap-x-8 gap-y-9 sm:grid-cols-2">
        {steps.map((step, index) => (
          <li key={step.title}>
            <StepTitle number={index + 1}>{step.title}</StepTitle>
            <p className="mt-3">{step.text}</p>
            <p className="mt-2 text-base text-muted">{step.example}</p>
          </li>
        ))}
      </ol>
      <p className="rounded-2xl bg-brand p-5 font-semibold leading-snug text-coal sm:p-6">
        En cas d’urgence vitale, elle n’attend pas : le patient reçoit aussitôt la consigne d’appeler les secours.
      </p>
      {children}
    </div>
    {__HAS_DALENDA_VIDEO__ ? <Video /> : <Screens />}
  </div>
)

export default DalendaShowcase
