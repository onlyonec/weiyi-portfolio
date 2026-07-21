export type GoalGridMode = "scatter" | "fill" | "matrix" | "market" | "tiers" | "reassemble"

export interface GoalGridCell {
  id: string
  score?: number
  label?: string
}

interface GoalGridProps {
  cells: readonly GoalGridCell[]
  mode: GoalGridMode
  reducedMotion?: boolean
  ariaLabel: string
}

export function GoalGrid({ cells, mode, ariaLabel }: GoalGridProps) {
  return (
    <div className={`goalgrid goalgrid--mode-${mode}`} role="img" aria-label={ariaLabel}>
      {cells.map((cell) => (
        <div key={cell.id} className="goalgrid-cell" data-score={cell.score}>
          {cell.score != null && <span className="goalgrid-cell__score">{cell.score}</span>}
          {cell.label && <span className="goalgrid-cell__label">{cell.label}</span>}
        </div>
      ))}
    </div>
  )
}
