interface LayerDiagramProps {
  layers: string[][]
  title: string
  compact?: boolean
}

/** Schéma d'architecture : chaque ligne appelle la suivante. */
const LayerDiagram = ({ layers, title, compact = false }: LayerDiagramProps) => (
  <ol aria-label={`Architecture : ${title}`} className="mx-auto flex w-full max-w-2xl flex-col items-center">
    {layers.map((layer, index) => (
      <li key={index} className="flex w-full flex-col items-center">
        {index > 0 && <span aria-hidden="true" className={`w-0.5 bg-brand ${compact ? 'h-4' : 'h-6'}`} />}
        <ul className="flex flex-wrap justify-center gap-2">
          {layer.map((node, position) => (
            <li
              key={position}
              className={`rounded-lg border-2 font-semibold leading-snug ${compact ? 'px-2.5 py-1 text-sm xl:px-3.5 xl:text-base' : 'px-4 py-1.5 text-base'} ${
                index === 0 ? 'border-brand bg-brand text-coal' : 'border-fg/50'
              }`}
            >
              {node}
            </li>
          ))}
        </ul>
      </li>
    ))}
  </ol>
)

export default LayerDiagram
