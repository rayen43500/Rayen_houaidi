import StepTitle from './StepTitle'
import { asset } from '../config/site'
import type { AppStep } from '../content/projects'

/**
 * Le parcours d'un utilisateur en trois étapes, avec de vrais écrans.
 * Téléphone et tablette : une bande à faire glisser. Ordinateur : trois colonnes.
 * --gutter : marge intérieure du conteneur, pour que la bande aille jusqu'au bord.
 */
const AppSteps = ({ steps, label }: { steps: AppStep[]; label: string }) => (
  <ol
    aria-label={`Étapes de ${label}`}
    tabIndex={0}
    className="mx-[calc(var(--gutter,1.25rem)*-1)] flex snap-x snap-mandatory scroll-px-[var(--gutter,1.25rem)] gap-4 overflow-x-auto px-[var(--gutter,1.25rem)] pb-3 sm:gap-6 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-8 lg:overflow-visible lg:px-0 lg:pb-0"
  >
    {steps.map((step, index) => (
      <li key={step.file} className="flex w-[80%] shrink-0 snap-start flex-col sm:w-[46%] lg:w-auto">
        <div className="flex min-h-14 items-center lg:min-h-0">
          <StepTitle number={index + 1}>{step.title}</StepTitle>
        </div>
        <p className="mb-5 mt-2 min-h-12 text-base text-muted">{step.text}</p>
        <div className="mt-auto h-[25rem] overflow-hidden rounded-2xl border border-fg/15 bg-surface sm:h-[28rem] lg:h-[31rem]">
          <img
            src={asset(`images/projets/${step.file}.webp`)}
            width={step.width}
            height={step.height}
            alt={step.alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top"
          />
        </div>
      </li>
    ))}
  </ol>
)

export default AppSteps
