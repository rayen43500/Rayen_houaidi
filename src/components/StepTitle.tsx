/** Titre d'étape numéroté, dans l'hexagone du logo. */
const StepTitle = ({ number, children }: { number: number; children: string }) => (
  <p className="flex items-center gap-3 text-xl font-bold leading-tight [font-stretch:115%] [overflow-wrap:anywhere] lg:text-2xl">
    <span aria-hidden="true" className="hexagon flex h-10 w-12 shrink-0 items-center justify-center bg-brand text-lg text-coal">
      {number}
    </span>
    {children}
  </p>
)

export default StepTitle
