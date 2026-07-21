import { GoalGrid } from "../GoalGrid"

const demoCells = Array.from({ length: 16 }, (_, i) => ({
  id: `product-cell-${i}`,
  score: Math.floor(Math.random() * 5) + 6,
}))

import { useStickyScene } from "../../hooks/useStickyScene"

export function ProductScene() {
  const stickyRef = useStickyScene()

  return (
    <section ref={stickyRef} className="sticky-scene" id="product">
      <div className="sticky-scene__visual">
        <div style={{ textAlign: "center" }}>
          <GoalGrid cells={demoCells} mode="fill" ariaLabel="Live GoalGrid scoring grid" />
          <p style={{ marginTop: "1rem", fontSize: "0.75rem", color: "var(--text-muted)" }}>2 minutes a night</p>
          <span className="badge-live" style={{ marginTop: "0.75rem" }}>
            Live today
          </span>
        </div>
      </div>
      <div className="sticky-scene__content">
        <div className="sticky-scene__block">
          <h3>Meet GoalGrid</h3>
          <div className="scene__text">
            <p>
              This is GoalGrid. Every evening, a kid answers a handful of "did I do my best to&hellip;?" questions and
              scores each one, one to ten. Two minutes.
            </p>
          </div>
        </div>
        <div className="sticky-scene__block">
          <div className="scene__text">
            <p>
              The grid fills in. The streak grows. And because a parent fills in their own grid right alongside them,
              it's not surveillance — it's a thing you do together. What compounds isn't the score. It's the identity
              underneath it.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
