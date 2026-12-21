import type { Project } from '../content/projects'

interface MetricsProps {
  metrics: NonNullable<Project['metrics']>
  stacked?: boolean
}

const Metrics = ({ metrics, stacked = false }: MetricsProps) => (
  <dl className={`grid gap-x-5 gap-y-4 sm:grid-cols-3 lg:gap-y-7 lg:gap-x-8 ${stacked ? 'lg:grid-cols-1' : ''}`}>
    {metrics.map((metric) => (
      <div key={metric.label} className="flex flex-col-reverse items-start justify-end gap-1 border-l-4 border-brand pl-4">
        <dt className="text-base leading-snug text-muted">{metric.label}</dt>
        <dd className="text-2xl sm:whitespace-nowrap font-bold leading-none tabular-nums text-accent-large [font-stretch:115%] lg:text-2xl xl:text-4xl">{metric.value}</dd>
      </div>
    ))}
  </dl>
)

export default Metrics
